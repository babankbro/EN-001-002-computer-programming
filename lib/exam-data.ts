// Auto-generated from DOCX exam files - DO NOT EDIT MANUALLY
// Run: node scripts/generate-exam-data.js

export interface ExamChoice {
  key: string;
  text: string;
}

export interface ExamQuestion {
  id: number;
  question: string;
  choices: ExamChoice[];
  answer: string;
  explanation: string;
}

export interface ExamData {
  moduleId: string;
  title: string;
  titleTh: string;
  totalQuestions: number;
  timeMinutes: number;
  questions: ExamQuestion[];
}

export const exams: ExamData[] = [
  {
    "moduleId": "01",
    "title": "Getting Started with Python",
    "titleTh": "เริ่มต้นกับภาษาไพทอน",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "ภาษา Python ถูกสร้างขึ้นโดยใคร?",
        "choices": [
          {
            "key": "ก",
            "text": "James Gosling"
          },
          {
            "key": "ข",
            "text": "Guido van Rossum"
          },
          {
            "key": "ค",
            "text": "Dennis Ritchie"
          },
          {
            "key": "ง",
            "text": "Linus Torvalds"
          }
        ],
        "answer": "ข",
        "explanation": "Guido van Rossum สร้างภาษา Python ในปี 1991 เพื่อให้อ่านง่ายและเขียนได้กระชับ"
      },
      {
        "id": 2,
        "question": "ข้อใดคือนามสกุลไฟล์ของโปรแกรม Python?",
        "choices": [
          {
            "key": "ก",
            "text": ".java"
          },
          {
            "key": "ข",
            "text": ".py"
          },
          {
            "key": "ค",
            "text": ".cpp"
          },
          {
            "key": "ง",
            "text": ".cs"
          }
        ],
        "answer": "ข",
        "explanation": "ไฟล์ Python ใช้นามสกุล .py เช่น hello.py"
      },
      {
        "id": 3,
        "question": "คำสั่งใดใช้แสดงข้อความออกทางหน้าจอใน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "echo()"
          },
          {
            "key": "ข",
            "text": "System.out.println()"
          },
          {
            "key": "ค",
            "text": "print()"
          },
          {
            "key": "ง",
            "text": "console.log()"
          }
        ],
        "answer": "ค",
        "explanation": "print() คือ built-in function ของ Python สำหรับแสดงผลลัพธ์"
      },
      {
        "id": 4,
        "question": "ผลลัพธ์ของคำสั่ง print(2 + 3) คือข้อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "2 + 3"
          },
          {
            "key": "ข",
            "text": "23"
          },
          {
            "key": "ค",
            "text": "5"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ค",
        "explanation": "Python คำนวณ 2 + 3 = 5 แล้วแสดงผลเป็นเลข 5"
      },
      {
        "id": 5,
        "question": "ข้อใดคือวิธีเขียน Comment แบบบรรทัดเดียวใน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "// ความคิดเห็น"
          },
          {
            "key": "ข",
            "text": "/* ความคิดเห็น */"
          },
          {
            "key": "ค",
            "text": "# ความคิดเห็น"
          },
          {
            "key": "ง",
            "text": "<!-- ความคิดเห็น -->"
          }
        ],
        "answer": "ค",
        "explanation": "Python ใช้ # สำหรับ comment แบบบรรทัดเดียว"
      },
      {
        "id": 6,
        "question": "การเยื้อง (Indentation) ใน Python มีความสำคัญอย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ทำให้โค้ดสวยงาม"
          },
          {
            "key": "ข",
            "text": "กำหนดขอบเขตบล็อกโค้ด"
          },
          {
            "key": "ค",
            "text": "ช่วยให้โค้ดทำงานเร็วขึ้น"
          },
          {
            "key": "ง",
            "text": "ไม่มีความสำคัญ"
          }
        ],
        "answer": "ข",
        "explanation": "Python ใช้ indentation (ช่องว่างหรือ tab) แทนวงเล็บปีกกาเพื่อกำหนดขอบเขตบล็อกโค้ด"
      },
      {
        "id": 7,
        "question": "ข้อใด ไม่ใช่ IDE/Editor ที่นิยมใช้เขียน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "VS Code"
          },
          {
            "key": "ข",
            "text": "PyCharm"
          },
          {
            "key": "ค",
            "text": "Thonny"
          },
          {
            "key": "ง",
            "text": "Photoshop"
          }
        ],
        "answer": "ง",
        "explanation": "Photoshop เป็นโปรแกรมแต่งภาพ ไม่ใช่ IDE สำหรับเขียนโค้ด"
      },
      {
        "id": 8,
        "question": "ข้อใดคือผลลัพธ์ของ print('Hello' + ' ' + 'World')?",
        "choices": [
          {
            "key": "ก",
            "text": "Hello World"
          },
          {
            "key": "ข",
            "text": "HelloWorld"
          },
          {
            "key": "ค",
            "text": "Hello + World"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ก",
        "explanation": "การใช้ + ระหว่าง string จะต่อ string เข้าด้วยกัน ได้ผล Hello World"
      },
      {
        "id": 9,
        "question": "Python จัดเป็นภาษาโปรแกรมประเภทใด?",
        "choices": [
          {
            "key": "ก",
            "text": "Compiled Language เท่านั้น"
          },
          {
            "key": "ข",
            "text": "Interpreted Language"
          },
          {
            "key": "ค",
            "text": "Assembly Language"
          },
          {
            "key": "ง",
            "text": "Machine Language"
          }
        ],
        "answer": "ข",
        "explanation": "Python เป็น Interpreted Language โค้ดถูก interpret และรันทีละบรรทัด"
      },
      {
        "id": 10,
        "question": "คำสั่ง input() ใน Python ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "แสดงข้อความ"
          },
          {
            "key": "ข",
            "text": "รับข้อมูลจากผู้ใช้"
          },
          {
            "key": "ค",
            "text": "คำนวณตัวเลข"
          },
          {
            "key": "ง",
            "text": "เปิดไฟล์"
          }
        ],
        "answer": "ข",
        "explanation": "input() รอรับข้อมูลที่ผู้ใช้พิมพ์เข้ามาจาก keyboard และส่งคืนเป็น string"
      },
      {
        "id": 11,
        "question": "ข้อใดคือวิธีรัน Python Script จาก Command Line ได้ถูกต้อง?",
        "choices": [
          {
            "key": "ก",
            "text": "run hello.py"
          },
          {
            "key": "ข",
            "text": "python hello.py"
          },
          {
            "key": "ค",
            "text": "execute hello.py"
          },
          {
            "key": "ง",
            "text": "start hello.py"
          }
        ],
        "answer": "ข",
        "explanation": "ใช้คำสั่ง python ตามด้วยชื่อไฟล์ เช่น python hello.py"
      },
      {
        "id": 12,
        "question": "ข้อใดเป็น keyword ของ Python?",
        "choices": [
          {
            "key": "ก",
            "text": "variable"
          },
          {
            "key": "ข",
            "text": "print"
          },
          {
            "key": "ค",
            "text": "if"
          },
          {
            "key": "ง",
            "text": "show"
          }
        ],
        "answer": "ค",
        "explanation": "if เป็น keyword ของ Python ส่วน print เป็น built-in function ไม่ใช่ keyword"
      },
      {
        "id": 13,
        "question": "ฟังก์ชัน len() ใน Python ใช้สำหรับ?",
        "choices": [
          {
            "key": "ก",
            "text": "แปลงเป็นตัวพิมพ์ใหญ่"
          },
          {
            "key": "ข",
            "text": "หาความยาวของ string หรือ list"
          },
          {
            "key": "ค",
            "text": "แปลงเป็นตัวเลข"
          },
          {
            "key": "ง",
            "text": "หาค่าต่ำสุด"
          }
        ],
        "answer": "ข",
        "explanation": "len() คืนค่าจำนวนตัวอักษรใน string หรือจำนวนสมาชิกใน list"
      },
      {
        "id": 14,
        "question": "ผลลัพธ์ของ print(type(42)) คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "<class 'str'>"
          },
          {
            "key": "ข",
            "text": "<class 'float'>"
          },
          {
            "key": "ค",
            "text": "<class 'int'>"
          },
          {
            "key": "ง",
            "text": "<class 'bool'>"
          }
        ],
        "answer": "ค",
        "explanation": "42 เป็นเลขจำนวนเต็ม ดังนั้น type() คืนค่า <class 'int'>"
      },
      {
        "id": 15,
        "question": "ข้อใดคือการตั้งชื่อตัวแปรที่ถูกต้องใน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "2name"
          },
          {
            "key": "ข",
            "text": "my-var"
          },
          {
            "key": "ค",
            "text": "my_var"
          },
          {
            "key": "ง",
            "text": "my var"
          }
        ],
        "answer": "ค",
        "explanation": "ชื่อตัวแปรใน Python ต้องขึ้นต้นด้วยตัวอักษรหรือ _ และใช้เฉพาะตัวอักษร ตัวเลข และ _"
      },
      {
        "id": 16,
        "question": "ข้อใดคือผลลัพธ์ของ print(10 // 3)?",
        "choices": [
          {
            "key": "ก",
            "text": "3.33"
          },
          {
            "key": "ข",
            "text": "3"
          },
          {
            "key": "ค",
            "text": "4"
          },
          {
            "key": "ง",
            "text": "1"
          }
        ],
        "answer": "ข",
        "explanation": "// คือ floor division หารแบบเอาเฉพาะส่วนเต็ม 10 // 3 = 3"
      },
      {
        "id": 17,
        "question": "ผลของ print(10 % 3) คือข้อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "3"
          },
          {
            "key": "ข",
            "text": "0"
          },
          {
            "key": "ค",
            "text": "1"
          },
          {
            "key": "ง",
            "text": "3.33"
          }
        ],
        "answer": "ค",
        "explanation": "% คือ modulo (เศษจากการหาร) 10 / 3 เหลือเศษ 1"
      },
      {
        "id": 18,
        "question": "ข้อใด ไม่ใช่ ชนิดข้อมูลพื้นฐานใน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "int"
          },
          {
            "key": "ข",
            "text": "str"
          },
          {
            "key": "ค",
            "text": "bool"
          },
          {
            "key": "ง",
            "text": "char"
          }
        ],
        "answer": "ง",
        "explanation": "Python ไม่มีชนิดข้อมูล char แบบ C/C++ ตัวอักษรเดียวก็ถือเป็น string"
      },
      {
        "id": 19,
        "question": "ผลลัพธ์ของ print('Py' * 3) คือข้อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "Py3"
          },
          {
            "key": "ข",
            "text": "PyPyPy"
          },
          {
            "key": "ค",
            "text": "Py Py Py"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ข",
        "explanation": "การใช้ * ระหว่าง string และตัวเลขจะซ้ำ string นั้น Py * 3 = PyPyPy"
      },
      {
        "id": 20,
        "question": "โปรแกรม Hello World ใน Python เขียนอย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "System.out.println('Hello World')"
          },
          {
            "key": "ข",
            "text": "print('Hello World')"
          },
          {
            "key": "ค",
            "text": "echo 'Hello World'"
          },
          {
            "key": "ง",
            "text": "Console.WriteLine('Hello World')"
          }
        ],
        "answer": "ข",
        "explanation": "ใน Python ใช้คำสั่ง print('Hello World') ซึ่งสั้นและอ่านง่ายกว่าภาษาอื่น"
      }
    ]
  },
  {
    "moduleId": "02",
    "title": "Variables, Types & Memory",
    "titleTh": "ตัวแปร ชนิดข้อมูล และหน่วยความจำ",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "ตัวแปรใน Python ต้องประกาศชนิดข้อมูลก่อนใช้งานหรือไม่?",
        "choices": [
          {
            "key": "ก",
            "text": "ต้องประกาศเสมอ"
          },
          {
            "key": "ข",
            "text": "ไม่ต้อง Python กำหนดให้อัตโนมัติ"
          },
          {
            "key": "ค",
            "text": "ต้องประกาศเฉพาะตัวเลข"
          },
          {
            "key": "ง",
            "text": "ต้องประกาศเฉพาะ string"
          }
        ],
        "answer": "ข",
        "explanation": "Python เป็น dynamically typed ไม่ต้องประกาศชนิดข้อมูล Python จะกำหนดให้เองเมื่อกำหนดค่า"
      },
      {
        "id": 2,
        "question": "ข้อใดคือผลลัพธ์ของ x = 5.0; print(type(x))?",
        "choices": [
          {
            "key": "ก",
            "text": "<class 'int'>"
          },
          {
            "key": "ข",
            "text": "<class 'float'>"
          },
          {
            "key": "ค",
            "text": "<class 'double'>"
          },
          {
            "key": "ง",
            "text": "<class 'decimal'>"
          }
        ],
        "answer": "ข",
        "explanation": "5.0 เป็นเลขทศนิยม Python จัดเป็น float"
      },
      {
        "id": 3,
        "question": "ผลลัพธ์ของ int('123') คือข้อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "'123'"
          },
          {
            "key": "ข",
            "text": "123"
          },
          {
            "key": "ค",
            "text": "Error"
          },
          {
            "key": "ง",
            "text": "123.0"
          }
        ],
        "answer": "ข",
        "explanation": "int() แปลง string '123' เป็นเลขจำนวนเต็ม 123"
      },
      {
        "id": 4,
        "question": "ผลลัพธ์ของ str(99) คือข้อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "99"
          },
          {
            "key": "ข",
            "text": "'99'"
          },
          {
            "key": "ค",
            "text": "Error"
          },
          {
            "key": "ง",
            "text": "99.0"
          }
        ],
        "answer": "ข",
        "explanation": "str() แปลงตัวเลข 99 เป็น string '99'"
      },
      {
        "id": 5,
        "question": "x = 10; x += 5 — ค่า x หลังจากนี้คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "5"
          },
          {
            "key": "ข",
            "text": "10"
          },
          {
            "key": "ค",
            "text": "15"
          },
          {
            "key": "ง",
            "text": "50"
          }
        ],
        "answer": "ค",
        "explanation": "x += 5 เทียบเท่า x = x + 5 = 10 + 5 = 15"
      },
      {
        "id": 6,
        "question": "ผลลัพธ์ของ bool(0) คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "True"
          },
          {
            "key": "ข",
            "text": "False"
          },
          {
            "key": "ค",
            "text": "0"
          },
          {
            "key": "ง",
            "text": "None"
          }
        ],
        "answer": "ข",
        "explanation": "ใน Python ค่า 0, None, '', [] จะถูกแปลงเป็น False โดย bool()"
      },
      {
        "id": 7,
        "question": "ข้อใดคือวิธีสลับค่าตัวแปรแบบ Pythonic?",
        "choices": [
          {
            "key": "ก",
            "text": "tmp=a; a=b; b=tmp"
          },
          {
            "key": "ข",
            "text": "a,b = b,a"
          },
          {
            "key": "ค",
            "text": "swap(a,b)"
          },
          {
            "key": "ง",
            "text": "ทั้ง ก และ ข ถูก"
          }
        ],
        "answer": "ง",
        "explanation": "Python รองรับทั้งสองวิธี แต่ a,b = b,a เป็นแบบ Pythonic ที่กระชับกว่า"
      },
      {
        "id": 8,
        "question": "ผลลัพธ์ของ round(3.14159, 2) คือข้อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "3.14"
          },
          {
            "key": "ข",
            "text": "3.1"
          },
          {
            "key": "ค",
            "text": "3.142"
          },
          {
            "key": "ง",
            "text": "3"
          }
        ],
        "answer": "ก",
        "explanation": "round(number, ndigits) ปัดเศษทศนิยม 2 ตำแหน่ง 3.14159 ปัดได้ 3.14"
      },
      {
        "id": 9,
        "question": "ข้อใด ไม่ใช่ ตัวดำเนินการเปรียบเทียบใน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "=="
          },
          {
            "key": "ข",
            "text": "!="
          },
          {
            "key": "ค",
            "text": ">="
          },
          {
            "key": "ง",
            "text": "=>"
          }
        ],
        "answer": "ง",
        "explanation": "=> ไม่มีใน Python ที่ถูกคือ >= (มากกว่าหรือเท่ากับ)"
      },
      {
        "id": 10,
        "question": "ผลลัพธ์ของ 3 ** 4 คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "12"
          },
          {
            "key": "ข",
            "text": "64"
          },
          {
            "key": "ค",
            "text": "81"
          },
          {
            "key": "ง",
            "text": "7"
          }
        ],
        "answer": "ค",
        "explanation": "** คือ exponentiation (ยกกำลัง) 3^4 = 81"
      },
      {
        "id": 11,
        "question": "x = 'Hello'; print(x[1]) ผลลัพธ์คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "H"
          },
          {
            "key": "ข",
            "text": "e"
          },
          {
            "key": "ค",
            "text": "l"
          },
          {
            "key": "ง",
            "text": "o"
          }
        ],
        "answer": "ข",
        "explanation": "String indexing เริ่มที่ 0: H=index 0, e=index 1"
      },
      {
        "id": 12,
        "question": "f-string ใน Python ใช้เพื่อ?",
        "choices": [
          {
            "key": "ก",
            "text": "สร้างไฟล์"
          },
          {
            "key": "ข",
            "text": "แทรกตัวแปรลงใน string"
          },
          {
            "key": "ค",
            "text": "แปลงเป็น float"
          },
          {
            "key": "ง",
            "text": "วนลูปใน string"
          }
        ],
        "answer": "ข",
        "explanation": "f-string (f'...{variable}...') ใช้แทรกค่าตัวแปรลงใน string ได้ง่าย"
      },
      {
        "id": 13,
        "question": "ผลลัพธ์ของ abs(-15) คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "-15"
          },
          {
            "key": "ข",
            "text": "15"
          },
          {
            "key": "ค",
            "text": "0"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ข",
        "explanation": "abs() คืนค่าสัมบูรณ์ (absolute value) ของตัวเลข"
      },
      {
        "id": 14,
        "question": "ข้อใดคือการกำหนดค่าหลายตัวแปรพร้อมกัน?",
        "choices": [
          {
            "key": "ก",
            "text": "a=1 b=2 c=3"
          },
          {
            "key": "ข",
            "text": "a,b,c = 1,2,3"
          },
          {
            "key": "ค",
            "text": "a=b=c=1,2,3"
          },
          {
            "key": "ง",
            "text": "set(a=1,b=2)"
          }
        ],
        "answer": "ข",
        "explanation": "Python รองรับ multiple assignment: a,b,c = 1,2,3"
      },
      {
        "id": 15,
        "question": "ค่าของ max(3, 7, 2, 9, 1) คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "3"
          },
          {
            "key": "ข",
            "text": "7"
          },
          {
            "key": "ค",
            "text": "2"
          },
          {
            "key": "ง",
            "text": "9"
          }
        ],
        "answer": "ง",
        "explanation": "max() คืนค่าสูงสุดในบรรดาค่าที่ส่งเข้าไป ในที่นี้คือ 9"
      },
      {
        "id": 16,
        "question": "ผลของ int(3.9) คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "4"
          },
          {
            "key": "ข",
            "text": "3"
          },
          {
            "key": "ค",
            "text": "3.9"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ข",
        "explanation": "int() ตัดทศนิยมทิ้ง (truncate) ไม่ใช่ปัดเศษ 3.9 จึงได้ 3"
      },
      {
        "id": 17,
        "question": "ชนิดข้อมูล NoneType ใน Python หมายถึง?",
        "choices": [
          {
            "key": "ก",
            "text": "ค่าศูนย์"
          },
          {
            "key": "ข",
            "text": "ไม่มีค่า/ว่างเปล่า"
          },
          {
            "key": "ค",
            "text": "False"
          },
          {
            "key": "ง",
            "text": "Empty string"
          }
        ],
        "answer": "ข",
        "explanation": "None ใน Python หมายถึงไม่มีค่า คล้าย null ในภาษาอื่น"
      },
      {
        "id": 18,
        "question": "ผลลัพธ์ของ 'python'.upper() คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "PYTHON"
          },
          {
            "key": "ข",
            "text": "python"
          },
          {
            "key": "ค",
            "text": "Python"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ก",
        "explanation": ".upper() แปลงทุกตัวอักษรเป็นพิมพ์ใหญ่"
      },
      {
        "id": 19,
        "question": "x = '10'; y = 5; print(x + str(y)) ผลคือ?",
        "choices": [
          {
            "key": "ก",
            "text": "15"
          },
          {
            "key": "ข",
            "text": "105"
          },
          {
            "key": "ค",
            "text": "10 5"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ข",
        "explanation": "str(5) = '5' แล้ว '10' + '5' = '105' (string concatenation)"
      },
      {
        "id": 20,
        "question": "ผลลัพธ์ของ print(type(True)) คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "<class 'int'>"
          },
          {
            "key": "ข",
            "text": "<class 'bool'>"
          },
          {
            "key": "ค",
            "text": "<class 'str'>"
          },
          {
            "key": "ง",
            "text": "<class 'bit'>"
          }
        ],
        "answer": "ข",
        "explanation": "True และ False เป็นชนิด bool ใน Python"
      }
    ]
  },
  {
    "moduleId": "03",
    "title": "Flow Control",
    "titleTh": "การควบคุมการทำงานของโปรแกรม",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "ข้อใดคือโครงสร้างเงื่อนไขใน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "if-then-else"
          },
          {
            "key": "ข",
            "text": "if-elif-else"
          },
          {
            "key": "ค",
            "text": "switch-case"
          },
          {
            "key": "ง",
            "text": "when-otherwise"
          }
        ],
        "answer": "ข",
        "explanation": "Python ใช้ if-elif-else สำหรับโครงสร้างเงื่อนไข ไม่มี switch-case"
      },
      {
        "id": 2,
        "question": "ผลลัพธ์ของโค้ด: x=10; print('บวก' if x>0 else 'ลบ') คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "ลบ"
          },
          {
            "key": "ข",
            "text": "บวก"
          },
          {
            "key": "ค",
            "text": "0"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ข",
        "explanation": "x=10 > 0 เป็น True ดังนั้น ternary expression คืนค่า 'บวก'"
      },
      {
        "id": 3,
        "question": "for i in range(5) จะวนซ้ำกี่ครั้ง?",
        "choices": [
          {
            "key": "ก",
            "text": "4"
          },
          {
            "key": "ข",
            "text": "5"
          },
          {
            "key": "ค",
            "text": "6"
          },
          {
            "key": "ง",
            "text": "10"
          }
        ],
        "answer": "ข",
        "explanation": "range(5) สร้างค่า 0,1,2,3,4 รวม 5 ค่า วนลูป 5 ครั้ง"
      },
      {
        "id": 4,
        "question": "ผลลัพธ์ของ range(2, 8, 2) คือ sequence ใด?",
        "choices": [
          {
            "key": "ก",
            "text": "2,4,6,8"
          },
          {
            "key": "ข",
            "text": "2,4,6"
          },
          {
            "key": "ค",
            "text": "0,2,4,6,8"
          },
          {
            "key": "ง",
            "text": "2,3,4,5,6,7"
          }
        ],
        "answer": "ข",
        "explanation": "range(start, stop, step) = range(2,8,2) ให้ 2,4,6 (หยุดก่อน 8)"
      },
      {
        "id": 5,
        "question": "คำสั่ง break ใน loop ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "หยุดพักการทำงาน"
          },
          {
            "key": "ข",
            "text": "ออกจาก loop ทันที"
          },
          {
            "key": "ค",
            "text": "ข้ามรอบนั้นไป"
          },
          {
            "key": "ง",
            "text": "ทำซ้ำรอบเดิม"
          }
        ],
        "answer": "ข",
        "explanation": "break ออกจาก loop ทันทีโดยไม่รอครบจำนวนรอบ"
      },
      {
        "id": 6,
        "question": "คำสั่ง continue ใน loop ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ออกจาก loop"
          },
          {
            "key": "ข",
            "text": "ข้ามรอบปัจจุบันไปรอบถัดไป"
          },
          {
            "key": "ค",
            "text": "หยุด loop ชั่วคราว"
          },
          {
            "key": "ง",
            "text": "วนลูปซ้ำรอบเดิม"
          }
        ],
        "answer": "ข",
        "explanation": "continue ข้ามโค้ดที่เหลือในรอบปัจจุบันและไปยังรอบถัดไป"
      },
      {
        "id": 7,
        "question": "ตัวดำเนินการ and ใน Python ทำงานอย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "คืน True ถ้าเงื่อนไขใดเงื่อนไขหนึ่ง True"
          },
          {
            "key": "ข",
            "text": "คืน True เฉพาะเมื่อทั้งสองเงื่อนไขเป็น True"
          },
          {
            "key": "ค",
            "text": "คืนค่าตรงกันข้าม"
          },
          {
            "key": "ง",
            "text": "ใช้แทน + ใน string"
          }
        ],
        "answer": "ข",
        "explanation": "and คืน True เฉพาะเมื่อทั้งสองฝั่งเป็น True ถ้าใดเป็น False ผลเป็น False"
      },
      {
        "id": 8,
        "question": "while loop ต่างจาก for loop อย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "while ใช้กับ list ไม่ได้"
          },
          {
            "key": "ข",
            "text": "while วนตามเงื่อนไข for วนตามลำดับ/จำนวนรอบ"
          },
          {
            "key": "ค",
            "text": "for เร็วกว่า while เสมอ"
          },
          {
            "key": "ง",
            "text": "ไม่ต่างกัน"
          }
        ],
        "answer": "ข",
        "explanation": "while วนตราบที่เงื่อนไขยังเป็น True, for วนตาม iterable หรือ range"
      },
      {
        "id": 9,
        "question": "ผลลัพธ์ของโค้ดนี้คือ? for i in range(3): print(i)",
        "choices": [
          {
            "key": "ก",
            "text": "1 2 3"
          },
          {
            "key": "ข",
            "text": "0 1 2"
          },
          {
            "key": "ค",
            "text": "0 1 2 3"
          },
          {
            "key": "ง",
            "text": "1 2"
          }
        ],
        "answer": "ข",
        "explanation": "range(3) ให้ 0,1,2 ดังนั้นพิมพ์ 0, 1, 2 (แยกบรรทัด)"
      },
      {
        "id": 10,
        "question": "not True คืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "True"
          },
          {
            "key": "ข",
            "text": "False"
          },
          {
            "key": "ค",
            "text": "None"
          },
          {
            "key": "ง",
            "text": "0"
          }
        ],
        "answer": "ข",
        "explanation": "not เป็น logical NOT operator ทำให้ค่าตรงกันข้าม not True = False"
      },
      {
        "id": 11,
        "question": "Infinite loop เกิดขึ้นเมื่อ?",
        "choices": [
          {
            "key": "ก",
            "text": "ใช้ for loop"
          },
          {
            "key": "ข",
            "text": "เงื่อนไขของ while เป็น True ตลอด"
          },
          {
            "key": "ค",
            "text": "ใช้ break"
          },
          {
            "key": "ง",
            "text": "ตัวแปร counter ไม่ถูกกำหนด"
          }
        ],
        "answer": "ข",
        "explanation": "ถ้าเงื่อนไขของ while ไม่เคยเป็น False โปรแกรมจะวนซ้ำไม่จบ"
      },
      {
        "id": 12,
        "question": "ข้อใดคือการเขียน nested loop?",
        "choices": [
          {
            "key": "ก",
            "text": "สองลูปติดกัน"
          },
          {
            "key": "ข",
            "text": "ลูปซ้อนอยู่ภายในลูปอีกชั้น"
          },
          {
            "key": "ค",
            "text": "ใช้ for และ while คู่กัน"
          },
          {
            "key": "ง",
            "text": "วนลูปย้อนกลับ"
          }
        ],
        "answer": "ข",
        "explanation": "Nested loop คือลูปที่อยู่ภายในลูปอื่น ใช้สำหรับข้อมูล 2 มิติ"
      },
      {
        "id": 13,
        "question": "for i in 'ABC' จะให้ค่า i เป็นอะไรบ้าง?",
        "choices": [
          {
            "key": "ก",
            "text": "A, B, C"
          },
          {
            "key": "ข",
            "text": "ABC"
          },
          {
            "key": "ค",
            "text": "0, 1, 2"
          },
          {
            "key": "ง",
            "text": "65, 66, 67"
          }
        ],
        "answer": "ก",
        "explanation": "Python วน iterate ผ่านตัวอักษรแต่ละตัวใน string ได้โดยตรง"
      },
      {
        "id": 14,
        "question": "คำสั่ง pass ใน Python ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ออกจากโปรแกรม"
          },
          {
            "key": "ข",
            "text": "ทำอะไรก็ไม่ทำ (placeholder)"
          },
          {
            "key": "ค",
            "text": "ส่งค่ากลับ"
          },
          {
            "key": "ง",
            "text": "หยุดลูป"
          }
        ],
        "answer": "ข",
        "explanation": "pass เป็น no-op statement ใช้เป็น placeholder เพื่อให้โค้ดผ่าน syntax check"
      },
      {
        "id": 15,
        "question": "ผลของ 5 > 3 and 2 < 1 คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "True"
          },
          {
            "key": "ข",
            "text": "False"
          },
          {
            "key": "ค",
            "text": "None"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ข",
        "explanation": "5 > 3 = True, 2 < 1 = False, True and False = False"
      },
      {
        "id": 16,
        "question": "ผลของ 5 > 3 or 2 < 1 คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "True"
          },
          {
            "key": "ข",
            "text": "False"
          },
          {
            "key": "ค",
            "text": "None"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ก",
        "explanation": "5 > 3 = True, 2 < 1 = False, True or False = True (พอมีหนึ่งอันเป็น True)"
      },
      {
        "id": 17,
        "question": "for i in range(1, 10, 3) วนกี่ครั้ง?",
        "choices": [
          {
            "key": "ก",
            "text": "3"
          },
          {
            "key": "ข",
            "text": "4"
          },
          {
            "key": "ค",
            "text": "9"
          },
          {
            "key": "ง",
            "text": "10"
          }
        ],
        "answer": "ก",
        "explanation": "range(1,10,3) ให้ 1,4,7 รวม 3 ค่า วนลูป 3 ครั้ง"
      },
      {
        "id": 18,
        "question": "ข้อใดคือรูปแบบที่ถูกต้องของ if-elif-else?",
        "choices": [
          {
            "key": "ก",
            "text": "if x>0: elif x<0: else:"
          },
          {
            "key": "ข",
            "text": "if(x>0){ } elif(x<0){ }"
          },
          {
            "key": "ค",
            "text": "if x>0:"
          },
          {
            "key": "ง",
            "text": "if x>0 then elif x<0"
          }
        ],
        "answer": "ค",
        "explanation": "Python ใช้ : และ indentation แทนวงเล็บปีกกา รูปแบบที่ถูกคือ ข้อ ค"
      },
      {
        "id": 19,
        "question": "while loop จะหยุดเมื่อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "ครบ 10 รอบ"
          },
          {
            "key": "ข",
            "text": "เมื่อเงื่อนไขเป็น False"
          },
          {
            "key": "ค",
            "text": "เมื่อใช้ continue"
          },
          {
            "key": "ง",
            "text": "เมื่อตัวแปรเป็น 0"
          }
        ],
        "answer": "ข",
        "explanation": "while loop หยุดเมื่อเงื่อนไขที่กำหนดกลายเป็น False"
      },
      {
        "id": 20,
        "question": "โค้ดต่อไปนี้แสดงผลอะไร? for i in range(5): if i == 3: break print(i)",
        "choices": [
          {
            "key": "ก",
            "text": "0 1 2 3 4"
          },
          {
            "key": "ข",
            "text": "0 1 2"
          },
          {
            "key": "ค",
            "text": "0 1 2 3"
          },
          {
            "key": "ง",
            "text": "3 4"
          }
        ],
        "answer": "ข",
        "explanation": "วนลูป i=0,1,2,3... เมื่อ i==3 จะ break ออก จึงพิมพ์เฉพาะ 0, 1, 2"
      }
    ]
  },
  {
    "moduleId": "04",
    "title": "Functions",
    "titleTh": "ฟังก์ชัน",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "คำสั่งใดใช้นิยามฟังก์ชันใน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "function"
          },
          {
            "key": "ข",
            "text": "def"
          },
          {
            "key": "ค",
            "text": "func"
          },
          {
            "key": "ง",
            "text": "define"
          }
        ],
        "answer": "ข",
        "explanation": "Python ใช้ keyword def ในการนิยามฟังก์ชัน เช่น def my_func():"
      },
      {
        "id": 2,
        "question": "ฟังก์ชันที่ไม่มีคำสั่ง return จะคืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "0"
          },
          {
            "key": "ข",
            "text": "False"
          },
          {
            "key": "ค",
            "text": "None"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ค",
        "explanation": "ถ้าไม่มี return Python จะคืนค่า None โดยอัตโนมัติ"
      },
      {
        "id": 3,
        "question": "Default parameter คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "พารามิเตอร์บังคับ"
          },
          {
            "key": "ข",
            "text": "พารามิเตอร์ที่มีค่าเริ่มต้น ถ้าไม่ส่งก็ใช้ค่า default"
          },
          {
            "key": "ค",
            "text": "พารามิเตอร์ชนิด float"
          },
          {
            "key": "ง",
            "text": "พารามิเตอร์ตัวแรกเสมอ"
          }
        ],
        "answer": "ข",
        "explanation": "Default parameter คือพารามิเตอร์ที่ตั้งค่าเริ่มต้นไว้ เช่น def f(x=10): ถ้าไม่ส่ง x ก็ใช้ 10"
      },
      {
        "id": 4,
        "question": "Scope ของตัวแปร Local หมายถึงอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ใช้ได้ทุกที่ในโปรแกรม"
          },
          {
            "key": "ข",
            "text": "ใช้ได้เฉพาะภายในฟังก์ชันนั้น"
          },
          {
            "key": "ค",
            "text": "ใช้ได้ทุก module"
          },
          {
            "key": "ง",
            "text": "ใช้ได้เฉพาะ class"
          }
        ],
        "answer": "ข",
        "explanation": "ตัวแปร Local ถูกสร้างภายในฟังก์ชันและใช้ได้เฉพาะภายในฟังก์ชันนั้นเท่านั้น"
      },
      {
        "id": 5,
        "question": "keyword global ใน Python ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ประกาศตัวแปรใหม่"
          },
          {
            "key": "ข",
            "text": "อนุญาตให้แก้ไขตัวแปร global ภายในฟังก์ชัน"
          },
          {
            "key": "ค",
            "text": "นำเข้า module"
          },
          {
            "key": "ง",
            "text": "สร้าง global function"
          }
        ],
        "answer": "ข",
        "explanation": "global บอก Python ว่าตัวแปรชื่อนั้นเป็น global variable ให้ใช้และแก้ไขได้จากภายในฟังก์ชัน"
      },
      {
        "id": 6,
        "question": "Lambda function คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ฟังก์ชันที่มีชื่อยาว"
          },
          {
            "key": "ข",
            "text": "ฟังก์ชันนิรนามขนาดเล็ก 1 บรรทัด"
          },
          {
            "key": "ค",
            "text": "ฟังก์ชันที่ recursive"
          },
          {
            "key": "ง",
            "text": "ฟังก์ชัน built-in ของ Python"
          }
        ],
        "answer": "ข",
        "explanation": "lambda เป็นฟังก์ชันนิรนาม (anonymous function) ใช้สำหรับงานเล็กๆ เช่น lambda x: x*2"
      },
      {
        "id": 7,
        "question": "Recursive function คือฟังก์ชันที่?",
        "choices": [
          {
            "key": "ก",
            "text": "มีหลาย return"
          },
          {
            "key": "ข",
            "text": "เรียกตัวเองซ้ำๆ"
          },
          {
            "key": "ค",
            "text": "มีพารามิเตอร์มาก"
          },
          {
            "key": "ง",
            "text": "ไม่มี parameter"
          }
        ],
        "answer": "ข",
        "explanation": "Recursive function คือฟังก์ชันที่เรียกตัวเองภายในฟังก์ชัน ต้องมี base case เพื่อหยุด"
      },
      {
        "id": 8,
        "question": "ผลของ factorial(5) โดย factorial(n) = n * factorial(n-1), base: factorial(0)=1 คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "25"
          },
          {
            "key": "ข",
            "text": "60"
          },
          {
            "key": "ค",
            "text": "120"
          },
          {
            "key": "ง",
            "text": "5"
          }
        ],
        "answer": "ค",
        "explanation": "5! = 5×4×3×2×1 = 120"
      },
      {
        "id": 9,
        "question": "ข้อใดคือการเรียกฟังก์ชันโดยใช้ Keyword Argument?",
        "choices": [
          {
            "key": "ก",
            "text": "greet(Alice)"
          },
          {
            "key": "ข",
            "text": "greet(name='Alice')"
          },
          {
            "key": "ค",
            "text": "greet[name]"
          },
          {
            "key": "ง",
            "text": "name=greet(Alice)"
          }
        ],
        "answer": "ข",
        "explanation": "Keyword argument ระบุชื่อพารามิเตอร์ตอนเรียก เช่น greet(name='Alice')"
      },
      {
        "id": 10,
        "question": "*args ใน Python ใช้เพื่อ?",
        "choices": [
          {
            "key": "ก",
            "text": "คูณตัวเลข"
          },
          {
            "key": "ข",
            "text": "รับ positional arguments จำนวนไม่แน่นอน"
          },
          {
            "key": "ค",
            "text": "ส่งค่า keyword argument"
          },
          {
            "key": "ง",
            "text": "ประกาศ global variable"
          }
        ],
        "answer": "ข",
        "explanation": "*args ช่วยให้ฟังก์ชันรับ argument ได้หลายตัวโดยไม่ต้องระบุจำนวน เก็บเป็น tuple"
      },
      {
        "id": 11,
        "question": "**kwargs ใน Python ใช้เพื่อ?",
        "choices": [
          {
            "key": "ก",
            "text": "ยกกำลัง"
          },
          {
            "key": "ข",
            "text": "รับ keyword arguments จำนวนไม่แน่นอน เป็น dict"
          },
          {
            "key": "ค",
            "text": "วน iterate"
          },
          {
            "key": "ง",
            "text": "สร้าง class"
          }
        ],
        "answer": "ข",
        "explanation": "**kwargs รับ keyword argument หลายตัวเป็น dictionary"
      },
      {
        "id": 12,
        "question": "ฟังก์ชัน built-in sum([1,2,3,4]) คืนค่าเท่าใด?",
        "choices": [
          {
            "key": "ก",
            "text": "4"
          },
          {
            "key": "ข",
            "text": "24"
          },
          {
            "key": "ค",
            "text": "10"
          },
          {
            "key": "ง",
            "text": "1234"
          }
        ],
        "answer": "ค",
        "explanation": "sum() บวกค่าทุกตัวใน list: 1+2+3+4 = 10"
      },
      {
        "id": 13,
        "question": "ข้อใดคือโครงสร้างที่ถูกต้องของฟังก์ชัน Python?",
        "choices": [
          {
            "key": "ก",
            "text": "function greet(name) { return 'Hi' }"
          },
          {
            "key": "ข",
            "text": "def greet(name):"
          },
          {
            "key": "ค",
            "text": "def greet(name) => 'Hi ' + name"
          },
          {
            "key": "ง",
            "text": "greet = function(name): return 'Hi'"
          }
        ],
        "answer": "ข",
        "explanation": "Python ใช้ def ชื่อฟังก์ชัน(params): แล้วเยื้องโค้ดภายใน"
      },
      {
        "id": 14,
        "question": "Docstring ใน Python คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ชื่อตัวแปรพิเศษ"
          },
          {
            "key": "ข",
            "text": "คำอธิบายฟังก์ชันในรูปแบบ triple quote"
          },
          {
            "key": "ค",
            "text": "ฟังก์ชัน built-in"
          },
          {
            "key": "ง",
            "text": "ชนิดข้อมูลพิเศษ"
          }
        ],
        "answer": "ข",
        "explanation": "Docstring คือ string ที่เขียนไว้ใต้ def โดยใช้ triple quote เพื่ออธิบายฟังก์ชัน"
      },
      {
        "id": 15,
        "question": "help(print) ใช้สำหรับ?",
        "choices": [
          {
            "key": "ก",
            "text": "พิมพ์ข้อความ"
          },
          {
            "key": "ข",
            "text": "แสดง documentation ของฟังก์ชัน print"
          },
          {
            "key": "ค",
            "text": "แก้ไข print"
          },
          {
            "key": "ง",
            "text": "เปลี่ยนชื่อ print"
          }
        ],
        "answer": "ข",
        "explanation": "help() แสดง docstring และ documentation ของฟังก์ชันหรือ module ที่ระบุ"
      },
      {
        "id": 16,
        "question": "ผลของ max([5,2,8,1]) คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "5"
          },
          {
            "key": "ข",
            "text": "2"
          },
          {
            "key": "ค",
            "text": "8"
          },
          {
            "key": "ง",
            "text": "1"
          }
        ],
        "answer": "ค",
        "explanation": "max() คืนค่าสูงสุดใน list = 8"
      },
      {
        "id": 17,
        "question": "ข้อใดคือการใช้ map() ที่ถูกต้อง?",
        "choices": [
          {
            "key": "ก",
            "text": "map(list, func)"
          },
          {
            "key": "ข",
            "text": "map(func, iterable)"
          },
          {
            "key": "ค",
            "text": "map(iterable)"
          },
          {
            "key": "ง",
            "text": "map(func)"
          }
        ],
        "answer": "ข",
        "explanation": "map(function, iterable) ใช้ function กับทุกสมาชิกใน iterable"
      },
      {
        "id": 18,
        "question": "filter(lambda x: x>3, [1,2,3,4,5]) คืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "[1,2,3]"
          },
          {
            "key": "ข",
            "text": "[4,5]"
          },
          {
            "key": "ค",
            "text": "[3,4,5]"
          },
          {
            "key": "ง",
            "text": "[True,True]"
          }
        ],
        "answer": "ข",
        "explanation": "filter กรองเอาเฉพาะค่าที่ทำให้เงื่อนไขเป็น True: x>3 คือ 4 และ 5"
      },
      {
        "id": 19,
        "question": "ข้อใด ไม่ใช่ ข้อดีของการใช้ฟังก์ชัน?",
        "choices": [
          {
            "key": "ก",
            "text": "นำโค้ดกลับมาใช้ได้"
          },
          {
            "key": "ข",
            "text": "แก้ไขง่ายกว่า"
          },
          {
            "key": "ค",
            "text": "โปรแกรมรวมทำงานช้าลง"
          },
          {
            "key": "ง",
            "text": "อ่านโค้ดเข้าใจง่ายกว่า"
          }
        ],
        "answer": "ค",
        "explanation": "การใช้ฟังก์ชันไม่ทำให้โปรแกรมช้าลงอย่างมีนัยสำคัญ แต่มีข้อดีด้านการนำกลับมาใช้ใหม่และบำรุงรักษา"
      },
      {
        "id": 20,
        "question": "ผลลัพธ์ของโค้ดนี้คือ? def add(a, b=5): return a + b print(add(3))",
        "choices": [
          {
            "key": "ก",
            "text": "3"
          },
          {
            "key": "ข",
            "text": "5"
          },
          {
            "key": "ค",
            "text": "8"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ค",
        "explanation": "เรียก add(3) ส่งแค่ a=3 ส่วน b ใช้ default=5 ดังนั้น 3+5=8"
      }
    ]
  },
  {
    "moduleId": "05",
    "title": "Top-Down Design & Dictionary",
    "titleTh": "การออกแบบจากบนลงล่างและดิกชันนารี",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "Top-Down Design คือแนวคิดอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "เขียนโค้ดจากล่างขึ้นบน"
          },
          {
            "key": "ข",
            "text": "แบ่งปัญหาใหญ่เป็นส่วนย่อยๆ จากบนลงล่าง"
          },
          {
            "key": "ค",
            "text": "ออกแบบ UI ก่อนเสมอ"
          },
          {
            "key": "ง",
            "text": "เขียน function main ก่อนเสมอ"
          }
        ],
        "answer": "ข",
        "explanation": "Top-Down Design แบ่งปัญหาใหญ่เป็นปัญหาย่อยๆ ที่จัดการได้ง่ายกว่า"
      },
      {
        "id": 2,
        "question": "Dictionary ใน Python ใช้สัญลักษณ์ใดในการสร้าง?",
        "choices": [
          {
            "key": "ก",
            "text": "[]"
          },
          {
            "key": "ข",
            "text": "()"
          },
          {
            "key": "ค",
            "text": "{}"
          },
          {
            "key": "ง",
            "text": "<>"
          }
        ],
        "answer": "ค",
        "explanation": "Dictionary ใน Python ใช้วงเล็บปีกกา {} เช่น d = {'key': 'value'}"
      },
      {
        "id": 3,
        "question": "วิธีเข้าถึงค่าใน Dictionary ที่มี key='name' ทำอย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "d.name"
          },
          {
            "key": "ข",
            "text": "d['name']"
          },
          {
            "key": "ค",
            "text": "d(name)"
          },
          {
            "key": "ง",
            "text": "d->name"
          }
        ],
        "answer": "ข",
        "explanation": "ใช้ d['key'] หรือ d.get('key') เพื่อดึงค่าออกจาก dictionary"
      },
      {
        "id": 4,
        "question": "ข้อใดคือวิธีเพิ่ม key-value ใหม่ใน dictionary?",
        "choices": [
          {
            "key": "ก",
            "text": "d.add('k', 'v')"
          },
          {
            "key": "ข",
            "text": "d['k'] = 'v'"
          },
          {
            "key": "ค",
            "text": "d.insert('k', 'v')"
          },
          {
            "key": "ง",
            "text": "d.append({'k':'v'})"
          }
        ],
        "answer": "ข",
        "explanation": "กำหนดค่าตรงๆ d['key'] = value จะเพิ่ม key ใหม่ หรืออัปเดตถ้า key มีอยู่แล้ว"
      },
      {
        "id": 5,
        "question": "d.keys() ใน Python คืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ค่า (values) ทั้งหมด"
          },
          {
            "key": "ข",
            "text": "คีย์ (keys) ทั้งหมด"
          },
          {
            "key": "ค",
            "text": "คู่ key-value ทั้งหมด"
          },
          {
            "key": "ง",
            "text": "จำนวน element"
          }
        ],
        "answer": "ข",
        "explanation": "d.keys() คืน dict_keys object ที่มี key ทั้งหมดของ dictionary"
      },
      {
        "id": 6,
        "question": "d.values() ใน Python คืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "keys ทั้งหมด"
          },
          {
            "key": "ข",
            "text": "values ทั้งหมด"
          },
          {
            "key": "ค",
            "text": "คู่ key-value"
          },
          {
            "key": "ง",
            "text": "ความยาว"
          }
        ],
        "answer": "ข",
        "explanation": "d.values() คืน dict_values object ที่มีค่า value ทั้งหมด"
      },
      {
        "id": 7,
        "question": "d.items() คืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "keys เท่านั้น"
          },
          {
            "key": "ข",
            "text": "values เท่านั้น"
          },
          {
            "key": "ค",
            "text": "tuple ของ (key, value) ทุกคู่"
          },
          {
            "key": "ง",
            "text": "ความยาวของ dictionary"
          }
        ],
        "answer": "ค",
        "explanation": "d.items() คืนรายการ tuple (key, value) ใช้กับ for loop ได้สะดวก"
      },
      {
        "id": 8,
        "question": "วิธีลบ key ออกจาก dictionary ใช้คำสั่งใด?",
        "choices": [
          {
            "key": "ก",
            "text": "d.remove('key')"
          },
          {
            "key": "ข",
            "text": "del d['key']"
          },
          {
            "key": "ค",
            "text": "d.delete('key')"
          },
          {
            "key": "ง",
            "text": "d.pop หรือ del ก็ได้"
          }
        ],
        "answer": "ง",
        "explanation": "ลบได้ทั้ง del d['key'] หรือ d.pop('key') ซึ่งยังคืนค่า value ให้ด้วย"
      },
      {
        "id": 9,
        "question": "ข้อใดตรวจสอบว่า key อยู่ใน dictionary ได้ถูกต้อง?",
        "choices": [
          {
            "key": "ก",
            "text": "d.has('key')"
          },
          {
            "key": "ข",
            "text": "'key' in d"
          },
          {
            "key": "ค",
            "text": "d.contains('key')"
          },
          {
            "key": "ง",
            "text": "d.find('key')"
          }
        ],
        "answer": "ข",
        "explanation": "'key' in d คืน True ถ้า key นั้นมีอยู่ใน dictionary"
      },
      {
        "id": 10,
        "question": "ถ้า d = {'a': 1, 'b': 2} ผลของ len(d) คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "1"
          },
          {
            "key": "ข",
            "text": "2"
          },
          {
            "key": "ค",
            "text": "3"
          },
          {
            "key": "ง",
            "text": "4"
          }
        ],
        "answer": "ข",
        "explanation": "len() นับจำนวนคู่ key-value ใน dictionary ซึ่งมี 2 คู่"
      },
      {
        "id": 11,
        "question": "Stepwise Refinement คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "การทดสอบโค้ดทีละขั้น"
          },
          {
            "key": "ข",
            "text": "การแบ่งงานย่อยออกไปเรื่อยๆ จนถึงระดับที่โค้ดได้"
          },
          {
            "key": "ค",
            "text": "การ refactor โค้ด"
          },
          {
            "key": "ง",
            "text": "การ debug ทีละบรรทัด"
          }
        ],
        "answer": "ข",
        "explanation": "Stepwise Refinement คือการนำ Top-Down Design ไปใช้โดยแบ่งงานย่อยออกไปเรื่อยๆ จนสามารถเขียนโค้ดได้"
      },
      {
        "id": 12,
        "question": "d.get('key', 'default') ต่างจาก d['key'] อย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ไม่ต่างกัน"
          },
          {
            "key": "ข",
            "text": "get() ไม่ error ถ้า key ไม่มี คืน default แทน"
          },
          {
            "key": "ค",
            "text": "get() เร็วกว่า"
          },
          {
            "key": "ง",
            "text": "get() แก้ไขค่าใน dict"
          }
        ],
        "answer": "ข",
        "explanation": "d.get('key', default) ถ้า key ไม่มี จะคืน default แทนการ raise KeyError"
      },
      {
        "id": 13,
        "question": "Dictionary ใน Python เป็น ordered หรือ unordered?",
        "choices": [
          {
            "key": "ก",
            "text": "Unordered ทุกเวอร์ชัน"
          },
          {
            "key": "ข",
            "text": "Ordered ตั้งแต่ Python 3.7+"
          },
          {
            "key": "ค",
            "text": "ขึ้นอยู่กับ OS"
          },
          {
            "key": "ง",
            "text": "ต้องใช้ OrderedDict เสมอ"
          }
        ],
        "answer": "ข",
        "explanation": "ตั้งแต่ Python 3.7+ dictionary รักษาลำดับการแทรกข้อมูล (insertion order)"
      },
      {
        "id": 14,
        "question": "ข้อใดสร้าง empty dictionary ได้ถูกต้อง?",
        "choices": [
          {
            "key": "ก",
            "text": "d = []"
          },
          {
            "key": "ข",
            "text": "d = ()"
          },
          {
            "key": "ค",
            "text": "d = {}"
          },
          {
            "key": "ง",
            "text": "d = dict()  หรือ  d = {}"
          }
        ],
        "answer": "ง",
        "explanation": "สร้าง empty dict ได้ทั้ง {} หรือ dict()"
      },
      {
        "id": 15,
        "question": "โค้ด for k, v in d.items(): print(k, v) ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "พิมพ์เฉพาะ keys"
          },
          {
            "key": "ข",
            "text": "พิมพ์เฉพาะ values"
          },
          {
            "key": "ค",
            "text": "พิมพ์ทุกคู่ key และ value"
          },
          {
            "key": "ง",
            "text": "นับจำนวน items"
          }
        ],
        "answer": "ค",
        "explanation": "d.items() คืน (key,value) ทุกคู่ ลูปนี้จึงพิมพ์ทุกคู่ key-value"
      },
      {
        "id": 16,
        "question": "ข้อใดคือข้อดีของ Top-Down Design?",
        "choices": [
          {
            "key": "ก",
            "text": "ทำให้โค้ดสั้นลง"
          },
          {
            "key": "ข",
            "text": "ง่ายต่อการแบ่งงานและทดสอบแต่ละส่วน"
          },
          {
            "key": "ค",
            "text": "ทำงานเร็วกว่า Bottom-Up"
          },
          {
            "key": "ง",
            "text": "ไม่ต้องเขียน comment"
          }
        ],
        "answer": "ข",
        "explanation": "Top-Down ช่วยให้แบ่งงานในทีมได้ง่าย ทดสอบแต่ละ module แยกกัน และแก้ไขง่ายกว่า"
      },
      {
        "id": 17,
        "question": "Dictionary comprehension ที่ถูกต้องคือข้อใด?",
        "choices": [
          {
            "key": "ก",
            "text": "{k: v for k, v in items}"
          },
          {
            "key": "ข",
            "text": "[k: v for k, v in items]"
          },
          {
            "key": "ค",
            "text": "(k: v for k, v in items)"
          },
          {
            "key": "ง",
            "text": "dict(k: v for k, v in items)"
          }
        ],
        "answer": "ก",
        "explanation": "Dictionary comprehension ใช้ {} และ : เช่น {k: v for k, v in items}"
      },
      {
        "id": 18,
        "question": "ผลของ {'a': 1, 'b': 2}.update({'b': 9, 'c': 3}) ทำให้ dict มีค่าอย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "{'a':1,'b':2}"
          },
          {
            "key": "ข",
            "text": "{'a':1,'b':9,'c':3}"
          },
          {
            "key": "ค",
            "text": "{'b':9,'c':3}"
          },
          {
            "key": "ง",
            "text": "Error"
          }
        ],
        "answer": "ข",
        "explanation": "update() เพิ่ม/อัปเดต key ที่มีอยู่แล้วและเพิ่ม key ใหม่ ได้ {'a':1,'b':9,'c':3}"
      },
      {
        "id": 19,
        "question": "Pseudocode ใช้ทำอะไรใน Top-Down Design?",
        "choices": [
          {
            "key": "ก",
            "text": "รันโปรแกรมโดยตรง"
          },
          {
            "key": "ข",
            "text": "วางแผนโครงสร้างโปรแกรมก่อนเขียนโค้ดจริง"
          },
          {
            "key": "ค",
            "text": "ทดสอบ performance"
          },
          {
            "key": "ง",
            "text": "จัดการ database"
          }
        ],
        "answer": "ข",
        "explanation": "Pseudocode เป็นภาษากึ่งโค้ดกึ่งภาษาธรรมดา ใช้ออกแบบโครงสร้างก่อนลงมือเขียนโค้ด"
      },
      {
        "id": 20,
        "question": "ผลของ d = {}; d.setdefault('x', 0); d['x'] += 1; print(d['x']) คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "0"
          },
          {
            "key": "ข",
            "text": "1"
          },
          {
            "key": "ค",
            "text": "Error"
          },
          {
            "key": "ง",
            "text": "None"
          }
        ],
        "answer": "ข",
        "explanation": "setdefault ตั้งค่า 'x'=0 ถ้ายังไม่มี แล้ว += 1 ทำให้ 'x'=1"
      }
    ]
  },
  {
    "moduleId": "06",
    "title": "Data & CSV",
    "titleTh": "การจัดการข้อมูลและไฟล์ CSV",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "CSV ย่อมาจากอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Comma Separated Variables"
          },
          {
            "key": "ข",
            "text": "Comma Separated Values"
          },
          {
            "key": "ค",
            "text": "Coded String Values"
          },
          {
            "key": "ง",
            "text": "Computer Stored Values"
          }
        ],
        "answer": "ข",
        "explanation": "CSV = Comma-Separated Values ไฟล์ข้อมูลตารางที่คั่นด้วยจุลภาค"
      },
      {
        "id": 2,
        "question": "Library ใดของ Python ใช้สำหรับอ่าน/เขียนไฟล์ CSV?",
        "choices": [
          {
            "key": "ก",
            "text": "json"
          },
          {
            "key": "ข",
            "text": "csv"
          },
          {
            "key": "ค",
            "text": "os"
          },
          {
            "key": "ง",
            "text": "sys"
          }
        ],
        "answer": "ข",
        "explanation": "Python มี built-in module csv ที่ใช้จัดการไฟล์ CSV โดยเฉพาะ"
      },
      {
        "id": 3,
        "question": "pandas คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "เกมคอมพิวเตอร์"
          },
          {
            "key": "ข",
            "text": "library สำหรับวิเคราะห์และจัดการข้อมูลตาราง"
          },
          {
            "key": "ค",
            "text": "ระบบปฏิบัติการ"
          },
          {
            "key": "ง",
            "text": "database server"
          }
        ],
        "answer": "ข",
        "explanation": "pandas เป็น Python library ยอดนิยมสำหรับ data analysis มี DataFrame เป็นโครงสร้างหลัก"
      },
      {
        "id": 4,
        "question": "DataFrame ใน pandas คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "กราฟ 2 มิติ"
          },
          {
            "key": "ข",
            "text": "โครงสร้างข้อมูลตาราง 2 มิติ (แถวและคอลัมน์)"
          },
          {
            "key": "ค",
            "text": "list of lists"
          },
          {
            "key": "ง",
            "text": "ไฟล์ Excel"
          }
        ],
        "answer": "ข",
        "explanation": "DataFrame คือโครงสร้างหลักของ pandas เปรียบเหมือนตาราง Excel ใน Python"
      },
      {
        "id": 5,
        "question": "คำสั่งอ่าน CSV ด้วย pandas คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "pd.read_csv('file.csv')"
          },
          {
            "key": "ข",
            "text": "pd.open_csv('file.csv')"
          },
          {
            "key": "ค",
            "text": "pd.load('file.csv')"
          },
          {
            "key": "ง",
            "text": "pd.import_csv('file.csv')"
          }
        ],
        "answer": "ก",
        "explanation": "pd.read_csv() เป็นฟังก์ชันมาตรฐานของ pandas สำหรับอ่านไฟล์ CSV"
      },
      {
        "id": 6,
        "question": "df.head() ใน pandas ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "แสดงแถวสุดท้าย 5 แถว"
          },
          {
            "key": "ข",
            "text": "แสดง 5 แถวแรก (default)"
          },
          {
            "key": "ค",
            "text": "แสดงชื่อคอลัมน์"
          },
          {
            "key": "ง",
            "text": "นับจำนวนแถว"
          }
        ],
        "answer": "ข",
        "explanation": "df.head(n) แสดง n แถวแรก ถ้าไม่ระบุ n ค่า default คือ 5"
      },
      {
        "id": 7,
        "question": "df.shape ใน pandas คืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ชื่อคอลัมน์"
          },
          {
            "key": "ข",
            "text": "ชนิดข้อมูล"
          },
          {
            "key": "ค",
            "text": "(จำนวนแถว, จำนวนคอลัมน์)"
          },
          {
            "key": "ง",
            "text": "ค่าทางสถิติ"
          }
        ],
        "answer": "ค",
        "explanation": "df.shape คืน tuple (rows, columns) บอกขนาดของ DataFrame"
      },
      {
        "id": 8,
        "question": "วิธีเลือกเฉพาะคอลัมน์ 'age' จาก DataFrame df คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "df.age"
          },
          {
            "key": "ข",
            "text": "df['age']"
          },
          {
            "key": "ค",
            "text": "df.column('age')"
          },
          {
            "key": "ง",
            "text": "ทั้ง ก และ ข ถูก"
          }
        ],
        "answer": "ง",
        "explanation": "สามารถเลือกคอลัมน์ได้ทั้ง df['age'] และ df.age (ถ้าชื่อไม่ชนกับ method)"
      },
      {
        "id": 9,
        "question": "matplotlib ใช้สำหรับ?",
        "choices": [
          {
            "key": "ก",
            "text": "วิเคราะห์ข้อมูล"
          },
          {
            "key": "ข",
            "text": "สร้างกราฟและ visualization"
          },
          {
            "key": "ค",
            "text": "จัดการไฟล์"
          },
          {
            "key": "ง",
            "text": "เชื่อมต่อ database"
          }
        ],
        "answer": "ข",
        "explanation": "matplotlib เป็น library สำหรับสร้างกราฟและ visualization ข้อมูลใน Python"
      },
      {
        "id": 10,
        "question": "plt.show() ใน matplotlib ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "บันทึกกราฟ"
          },
          {
            "key": "ข",
            "text": "แสดงกราฟที่สร้างไว้"
          },
          {
            "key": "ค",
            "text": "ลบกราฟ"
          },
          {
            "key": "ง",
            "text": "กำหนดขนาดกราฟ"
          }
        ],
        "answer": "ข",
        "explanation": "plt.show() แสดงกราฟที่ plot ไว้บนหน้าจอ"
      },
      {
        "id": 11,
        "question": "คำสั่ง df.describe() ใน pandas ให้ข้อมูลอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ชื่อคอลัมน์เท่านั้น"
          },
          {
            "key": "ข",
            "text": "สถิติสรุป: mean, std, min, max ฯลฯ"
          },
          {
            "key": "ค",
            "text": "ชนิดข้อมูลแต่ละคอลัมน์"
          },
          {
            "key": "ง",
            "text": "จำนวน null"
          }
        ],
        "answer": "ข",
        "explanation": "df.describe() แสดงสถิติเชิงพรรณนาของคอลัมน์ตัวเลข: count, mean, std, min, 25%, 50%, 75%, max"
      },
      {
        "id": 12,
        "question": "df.dropna() ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ลบคอลัมน์ว่าง"
          },
          {
            "key": "ข",
            "text": "ลบแถวที่มีค่า NaN"
          },
          {
            "key": "ค",
            "text": "เติมค่า NaN"
          },
          {
            "key": "ง",
            "text": "เรียงข้อมูล"
          }
        ],
        "answer": "ข",
        "explanation": "dropna() ลบแถว (หรือคอลัมน์) ที่มีค่า NaN ออกจาก DataFrame"
      },
      {
        "id": 13,
        "question": "plt.plot(x, y) สร้างกราฟประเภทใด?",
        "choices": [
          {
            "key": "ก",
            "text": "Bar chart"
          },
          {
            "key": "ข",
            "text": "Pie chart"
          },
          {
            "key": "ค",
            "text": "Line chart"
          },
          {
            "key": "ง",
            "text": "Scatter plot"
          }
        ],
        "answer": "ค",
        "explanation": "plt.plot() สร้างกราฟเส้น (line chart) ซึ่งเหมาะกับข้อมูลที่ต่อเนื่องตามเวลา"
      },
      {
        "id": 14,
        "question": "วิธีบันทึก DataFrame เป็นไฟล์ CSV คือ?",
        "choices": [
          {
            "key": "ก",
            "text": "df.save('out.csv')"
          },
          {
            "key": "ข",
            "text": "df.to_csv('out.csv', index=False)"
          },
          {
            "key": "ค",
            "text": "df.write_csv('out.csv')"
          },
          {
            "key": "ง",
            "text": "csv.write(df, 'out.csv')"
          }
        ],
        "answer": "ข",
        "explanation": "df.to_csv() บันทึก DataFrame เป็น CSV โดย index=False ป้องกันบันทึก index แถวลงไปด้วย"
      },
      {
        "id": 15,
        "question": "df.groupby('category').sum() ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "กรองข้อมูล"
          },
          {
            "key": "ข",
            "text": "จัดกลุ่มตาม category แล้วรวมค่า"
          },
          {
            "key": "ค",
            "text": "เรียงข้อมูล"
          },
          {
            "key": "ง",
            "text": "ลบข้อมูลซ้ำ"
          }
        ],
        "answer": "ข",
        "explanation": "groupby() จัดกลุ่มแถวตามค่าใน column ที่ระบุ .sum() รวมค่าตัวเลขของแต่ละกลุ่ม"
      },
      {
        "id": 16,
        "question": "numpy ใช้สำหรับ?",
        "choices": [
          {
            "key": "ก",
            "text": "สร้าง web app"
          },
          {
            "key": "ข",
            "text": "คำนวณทางคณิตศาสตร์และ array หลายมิติ"
          },
          {
            "key": "ค",
            "text": "จัดการ network"
          },
          {
            "key": "ง",
            "text": "เขียน SQL"
          }
        ],
        "answer": "ข",
        "explanation": "numpy เป็น library สำหรับ numerical computing รองรับ array หลายมิติและ mathematical operations"
      },
      {
        "id": 17,
        "question": "df.sort_values('score', ascending=False) ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "เรียงจากน้อยไปมาก"
          },
          {
            "key": "ข",
            "text": "เรียงจากมากไปน้อย"
          },
          {
            "key": "ค",
            "text": "กรองแถวที่ score=False"
          },
          {
            "key": "ง",
            "text": "ลบคอลัมน์ score"
          }
        ],
        "answer": "ข",
        "explanation": "ascending=False เรียงจากมากไปน้อย (descending)"
      },
      {
        "id": 18,
        "question": "plt.bar(x, height) สร้างกราฟประเภทใด?",
        "choices": [
          {
            "key": "ก",
            "text": "Line chart"
          },
          {
            "key": "ข",
            "text": "Bar chart"
          },
          {
            "key": "ค",
            "text": "Pie chart"
          },
          {
            "key": "ง",
            "text": "Histogram"
          }
        ],
        "answer": "ข",
        "explanation": "plt.bar() สร้างกราฟแท่ง (bar chart) สำหรับเปรียบเทียบค่าระหว่างหมวดหมู่"
      },
      {
        "id": 19,
        "question": "df.fillna(0) ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ลบแถวที่มี 0"
          },
          {
            "key": "ข",
            "text": "เปลี่ยนค่า NaN เป็น 0"
          },
          {
            "key": "ค",
            "text": "กรองค่า 0 ออก"
          },
          {
            "key": "ง",
            "text": "นับจำนวน 0"
          }
        ],
        "answer": "ข",
        "explanation": "fillna(value) เติมค่าที่กำหนดแทนที่ NaN ใน DataFrame"
      },
      {
        "id": 20,
        "question": "df[df['age'] > 18] ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "แสดง column age เท่านั้น"
          },
          {
            "key": "ข",
            "text": "กรองเฉพาะแถวที่ age > 18"
          },
          {
            "key": "ค",
            "text": "ลบแถวที่ age <= 18"
          },
          {
            "key": "ง",
            "text": "เรียงตาม age"
          }
        ],
        "answer": "ข",
        "explanation": "Boolean indexing: df[condition] กรองเฉพาะแถวที่เงื่อนไขเป็น True"
      }
    ]
  },
  {
    "moduleId": "07",
    "title": "Internet of Things (IoT)",
    "titleTh": "อินเตอร์เน็ตของสรรพสิ่ง",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "IoT ย่อมาจากอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Internet of Technology"
          },
          {
            "key": "ข",
            "text": "Internet of Things"
          },
          {
            "key": "ค",
            "text": "Interface of Technology"
          },
          {
            "key": "ง",
            "text": "Integration of Things"
          }
        ],
        "answer": "ข",
        "explanation": "IoT = Internet of Things หมายถึงอุปกรณ์ที่เชื่อมต่ออินเทอร์เน็ตได้"
      },
      {
        "id": 2,
        "question": "MicroPython คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Python สำหรับ mobile app"
          },
          {
            "key": "ข",
            "text": "Python ขนาดเล็กสำหรับ microcontroller"
          },
          {
            "key": "ค",
            "text": "Python version เก่า"
          },
          {
            "key": "ง",
            "text": "Library สำหรับ AI"
          }
        ],
        "answer": "ข",
        "explanation": "MicroPython เป็น Python ที่ออกแบบมาให้ทำงานบน microcontroller เช่น ESP32, Raspberry Pi Pico"
      },
      {
        "id": 3,
        "question": "ESP32 คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Sensor วัดอุณหภูมิ"
          },
          {
            "key": "ข",
            "text": "Microcontroller ที่มี Wi-Fi และ Bluetooth ในตัว"
          },
          {
            "key": "ค",
            "text": "Operating system"
          },
          {
            "key": "ง",
            "text": "Cloud platform"
          }
        ],
        "answer": "ข",
        "explanation": "ESP32 เป็น microcontroller จาก Espressif มี Wi-Fi และ Bluetooth ในตัว นิยมใช้งาน IoT"
      },
      {
        "id": 4,
        "question": "Wokwi คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ภาษาโปรแกรม IoT"
          },
          {
            "key": "ข",
            "text": "Online simulator สำหรับ Arduino/ESP32"
          },
          {
            "key": "ค",
            "text": "Cloud database"
          },
          {
            "key": "ง",
            "text": "IoT protocol"
          }
        ],
        "answer": "ข",
        "explanation": "Wokwi เป็น online circuit simulator ที่จำลองการทำงานของ Arduino, ESP32 และอุปกรณ์ IoT อื่นๆ ได้"
      },
      {
        "id": 5,
        "question": "GPIO ย่อมาจากอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "General Purpose Input/Output"
          },
          {
            "key": "ข",
            "text": "Global Protocol I/O"
          },
          {
            "key": "ค",
            "text": "Graphic Processing I/O"
          },
          {
            "key": "ง",
            "text": "General Protocol Interface/Output"
          }
        ],
        "answer": "ก",
        "explanation": "GPIO = General Purpose Input/Output ขาของ microcontroller ที่ใช้รับส่งสัญญาณดิจิทัล/อนาล็อก"
      },
      {
        "id": 6,
        "question": "DHT22 คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Microcontroller"
          },
          {
            "key": "ข",
            "text": "Sensor วัดอุณหภูมิและความชื้น"
          },
          {
            "key": "ค",
            "text": "Motor driver"
          },
          {
            "key": "ง",
            "text": "LCD display"
          }
        ],
        "answer": "ข",
        "explanation": "DHT22 เป็น sensor วัดอุณหภูมิ (-40 ถึง 80°C) และความชื้นสัมพัทธ์ (0-100%) ใช้งานกับ IoT"
      },
      {
        "id": 7,
        "question": "คำสั่ง machine.Pin(2, machine.Pin.OUT) ใน MicroPython ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "อ่านค่าจาก pin 2"
          },
          {
            "key": "ข",
            "text": "กำหนด pin 2 เป็น output"
          },
          {
            "key": "ค",
            "text": "ลบ pin 2"
          },
          {
            "key": "ง",
            "text": "เปิด serial port"
          }
        ],
        "answer": "ข",
        "explanation": "machine.Pin(id, mode) กำหนด GPIO pin โดย Pin.OUT = output mode ใช้ควบคุม LED เป็นต้น"
      },
      {
        "id": 8,
        "question": "LED ต่ออยู่กับ GPIO pin ในกรณีใดจึงจะติด?",
        "choices": [
          {
            "key": "ก",
            "text": "เมื่อ pin.value(0)"
          },
          {
            "key": "ข",
            "text": "เมื่อ pin.value(1)"
          },
          {
            "key": "ค",
            "text": "เมื่อ pin.value(-1)"
          },
          {
            "key": "ง",
            "text": "เมื่อ pin.toggle()"
          }
        ],
        "answer": "ข",
        "explanation": "pin.value(1) ส่งแรงดัน HIGH (~3.3V) ทำให้ LED ที่ต่อแบบ active-high สว่างขึ้น"
      },
      {
        "id": 9,
        "question": "time.sleep(1) ใน MicroPython ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "หยุด 1 มิลลิวินาที"
          },
          {
            "key": "ข",
            "text": "หยุด 1 วินาที"
          },
          {
            "key": "ค",
            "text": "หยุด 1 นาที"
          },
          {
            "key": "ง",
            "text": "วน loop 1 ครั้ง"
          }
        ],
        "answer": "ข",
        "explanation": "time.sleep(seconds) หยุดการทำงาน ใน MicroPython ใช้ time.sleep(1) หยุด 1 วินาที"
      },
      {
        "id": 10,
        "question": "MQTT ใน IoT ใช้สำหรับ?",
        "choices": [
          {
            "key": "ก",
            "text": "วัดอุณหภูมิ"
          },
          {
            "key": "ข",
            "text": "Protocol รับส่งข้อมูลขนาดเล็กระหว่าง device"
          },
          {
            "key": "ค",
            "text": "เชื่อมต่อ display"
          },
          {
            "key": "ง",
            "text": "บูต microcontroller"
          }
        ],
        "answer": "ข",
        "explanation": "MQTT (Message Queuing Telemetry Transport) เป็น lightweight messaging protocol ยอดนิยมใน IoT"
      },
      {
        "id": 11,
        "question": "Relay ใน IoT ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "วัดแสง"
          },
          {
            "key": "ข",
            "text": "สวิตช์ไฟฟ้าควบคุมด้วยสัญญาณดิจิทัล"
          },
          {
            "key": "ค",
            "text": "แสดงผลตัวเลข"
          },
          {
            "key": "ง",
            "text": "รับข้อมูล GPS"
          }
        ],
        "answer": "ข",
        "explanation": "Relay คือสวิตช์ไฟฟ้าที่ควบคุมด้วยสัญญาณ 3.3V/5V ใช้เปิด-ปิดอุปกรณ์ไฟฟ้ากระแสสลับ"
      },
      {
        "id": 12,
        "question": "main.py ใน MicroPython มีความพิเศษอย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ไฟล์ config"
          },
          {
            "key": "ข",
            "text": "รันอัตโนมัติเมื่อบูต device"
          },
          {
            "key": "ค",
            "text": "ไฟล์ library"
          },
          {
            "key": "ง",
            "text": "ไฟล์ log"
          }
        ],
        "answer": "ข",
        "explanation": "ใน MicroPython ไฟล์ main.py จะรันอัตโนมัติหลัง boot.py เมื่อเปิดเครื่อง"
      },
      {
        "id": 13,
        "question": "Digital Signal ต่างจาก Analog Signal อย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Digital ต่อเนื่อง Analog ไม่ต่อเนื่อง"
          },
          {
            "key": "ข",
            "text": "Digital มีแค่ 2 ค่า (0/1) Analog มีค่าต่อเนื่อง"
          },
          {
            "key": "ค",
            "text": "Digital ช้ากว่า"
          },
          {
            "key": "ง",
            "text": "ไม่ต่างกัน"
          }
        ],
        "answer": "ข",
        "explanation": "Digital signal มีเพียง 2 ระดับ (HIGH/LOW) ส่วน Analog signal มีค่าต่อเนื่องหลายระดับ"
      },
      {
        "id": 14,
        "question": "PIR sensor ใช้ตรวจจับอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "อุณหภูมิ"
          },
          {
            "key": "ข",
            "text": "การเคลื่อนไหว (motion)"
          },
          {
            "key": "ค",
            "text": "ความชื้น"
          },
          {
            "key": "ง",
            "text": "แสง"
          }
        ],
        "answer": "ข",
        "explanation": "PIR (Passive Infrared) sensor ตรวจจับคลื่นความร้อนอินฟราเรดจากการเคลื่อนไหวของคน/สัตว์"
      },
      {
        "id": 15,
        "question": "while True: loop ใน IoT ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ทดสอบโค้ด"
          },
          {
            "key": "ข",
            "text": "วนตรวจสอบ sensor ตลอดเวลา"
          },
          {
            "key": "ค",
            "text": "สร้าง delay"
          },
          {
            "key": "ง",
            "text": "เชื่อมต่อ Wi-Fi"
          }
        ],
        "answer": "ข",
        "explanation": "while True เป็น infinite loop ที่ใช้ใน IoT devices เพื่อวนอ่านค่า sensor ตลอดเวลา"
      },
      {
        "id": 16,
        "question": "I2C ใน microcontroller คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Internet protocol"
          },
          {
            "key": "ข",
            "text": "Serial communication protocol ใช้แค่ 2 สาย"
          },
          {
            "key": "ค",
            "text": "Wireless protocol"
          },
          {
            "key": "ง",
            "text": "Power supply protocol"
          }
        ],
        "answer": "ข",
        "explanation": "I2C (Inter-Integrated Circuit) เป็น serial bus protocol ที่ใช้แค่ 2 สาย (SDA, SCL) เชื่อมต่ออุปกรณ์หลายตัวได้"
      },
      {
        "id": 17,
        "question": "ข้อใดคือตัวอย่างอุปกรณ์ IoT?",
        "choices": [
          {
            "key": "ก",
            "text": "USB flash drive"
          },
          {
            "key": "ข",
            "text": "Smart home thermostat"
          },
          {
            "key": "ค",
            "text": "Laser printer"
          },
          {
            "key": "ง",
            "text": "USB keyboard"
          }
        ],
        "answer": "ข",
        "explanation": "Smart thermostat เชื่อมต่ออินเทอร์เน็ต รับ-ส่งข้อมูล ควบคุมระยะไกลได้ จึงเป็น IoT device"
      },
      {
        "id": 18,
        "question": "micropython utime.ticks_ms() คืนค่าอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "เวลาปัจจุบันในวินาที"
          },
          {
            "key": "ข",
            "text": "จำนวน millisecond ตั้งแต่ boot"
          },
          {
            "key": "ค",
            "text": "timestamp UTC"
          },
          {
            "key": "ง",
            "text": "CPU clock speed"
          }
        ],
        "answer": "ข",
        "explanation": "utime.ticks_ms() คืนค่า millisecond counter ที่นับตั้งแต่ device boot ใช้วัดเวลาที่ผ่านไป"
      },
      {
        "id": 19,
        "question": "OLED display ใน IoT ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "วัดอุณหภูมิ"
          },
          {
            "key": "ข",
            "text": "แสดงข้อความและกราฟิก"
          },
          {
            "key": "ค",
            "text": "เก็บข้อมูล"
          },
          {
            "key": "ง",
            "text": "เชื่อมต่อ Wi-Fi"
          }
        ],
        "answer": "ข",
        "explanation": "OLED display เป็นหน้าจอขนาดเล็กที่แสดงข้อความ ตัวเลข และกราฟิกสำหรับ IoT devices"
      },
      {
        "id": 20,
        "question": "การ flash firmware ใน ESP32 หมายถึงอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "เพิ่มความเร็ว"
          },
          {
            "key": "ข",
            "text": "อัปโหลด operating system/MicroPython ลงชิป"
          },
          {
            "key": "ค",
            "text": "ล้างข้อมูล"
          },
          {
            "key": "ง",
            "text": "ทดสอบ hardware"
          }
        ],
        "answer": "ข",
        "explanation": "Flashing หมายถึงการเขียน firmware (เช่น MicroPython) ลง flash memory ของ ESP32"
      }
    ]
  },
  {
    "moduleId": "08",
    "title": "Class and Objects (OOP)",
    "titleTh": "คลาสและวัตถุ",
    "totalQuestions": 20,
    "timeMinutes": 30,
    "questions": [
      {
        "id": 1,
        "question": "OOP ย่อมาจากอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "Object Oriented Problem"
          },
          {
            "key": "ข",
            "text": "Object Oriented Programming"
          },
          {
            "key": "ค",
            "text": "Output Oriented Process"
          },
          {
            "key": "ง",
            "text": "Open Object Protocol"
          }
        ],
        "answer": "ข",
        "explanation": "OOP = Object-Oriented Programming การเขียนโปรแกรมเชิงวัตถุ"
      },
      {
        "id": 2,
        "question": "Class ใน Python ใช้ keyword ใดในการนิยาม?",
        "choices": [
          {
            "key": "ก",
            "text": "object"
          },
          {
            "key": "ข",
            "text": "class"
          },
          {
            "key": "ค",
            "text": "def"
          },
          {
            "key": "ง",
            "text": "type"
          }
        ],
        "answer": "ข",
        "explanation": "Python ใช้ keyword class ในการนิยาม class เช่น class Dog:"
      },
      {
        "id": 3,
        "question": "__init__ method ใน Python class ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ลบ object"
          },
          {
            "key": "ข",
            "text": "initialize (กำหนดค่าเริ่มต้น) ของ object"
          },
          {
            "key": "ค",
            "text": "print object"
          },
          {
            "key": "ง",
            "text": "copy object"
          }
        ],
        "answer": "ข",
        "explanation": "__init__ คือ constructor เรียกอัตโนมัติเมื่อสร้าง object ใหม่ ใช้กำหนดค่า attribute เริ่มต้น"
      },
      {
        "id": 4,
        "question": "self ใน Python class หมายถึงอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ชื่อ class"
          },
          {
            "key": "ข",
            "text": "reference ไปยัง object ปัจจุบัน"
          },
          {
            "key": "ค",
            "text": "ชื่อ method"
          },
          {
            "key": "ง",
            "text": "ค่าเริ่มต้น"
          }
        ],
        "answer": "ข",
        "explanation": "self คือ reference ไปยัง instance ปัจจุบัน ทุก method ใน class ต้องรับ self เป็น parameter แรก"
      },
      {
        "id": 5,
        "question": "Encapsulation ใน OOP หมายถึง?",
        "choices": [
          {
            "key": "ก",
            "text": "การสืบทอดคุณสมบัติ"
          },
          {
            "key": "ข",
            "text": "การซ่อนรายละเอียดภายใน และเปิดเผยเฉพาะที่จำเป็น"
          },
          {
            "key": "ค",
            "text": "การมีหลายรูปแบบ"
          },
          {
            "key": "ง",
            "text": "การสร้าง object"
          }
        ],
        "answer": "ข",
        "explanation": "Encapsulation คือการรวมข้อมูลและ method ไว้ใน class พร้อมซ่อน implementation detail"
      },
      {
        "id": 6,
        "question": "Inheritance ใน Python ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ลบ method"
          },
          {
            "key": "ข",
            "text": "ให้ subclass รับ attribute และ method จาก parent class"
          },
          {
            "key": "ค",
            "text": "แชร์ตัวแปร global"
          },
          {
            "key": "ง",
            "text": "import module"
          }
        ],
        "answer": "ข",
        "explanation": "Inheritance ทำให้ subclass ได้รับ attributes และ methods จาก parent class โดยไม่ต้องเขียนซ้ำ"
      },
      {
        "id": 7,
        "question": "Polymorphism ใน OOP หมายถึง?",
        "choices": [
          {
            "key": "ก",
            "text": "มีหลาย class"
          },
          {
            "key": "ข",
            "text": "object หลายชนิดสามารถตอบสนองต่อ method เดียวกันในแบบของตน"
          },
          {
            "key": "ค",
            "text": "มีหลาย module"
          },
          {
            "key": "ง",
            "text": "มีหลาย file"
          }
        ],
        "answer": "ข",
        "explanation": "Polymorphism ทำให้ objects ต่างชนิดกันสามารถใช้ method ชื่อเดียวกัน แต่ทำงานต่างกัน"
      },
      {
        "id": 8,
        "question": "Method Overriding คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "สร้าง method ใหม่"
          },
          {
            "key": "ข",
            "text": "subclass เขียน method ชื่อเดียวกับ parent ใหม่ให้ทำงานต่างออกไป"
          },
          {
            "key": "ค",
            "text": "ลบ method"
          },
          {
            "key": "ง",
            "text": "เรียก method หลายครั้ง"
          }
        ],
        "answer": "ข",
        "explanation": "Method overriding คือการที่ subclass นิยาม method ชื่อเดียวกับ parent แต่ implement ใหม่"
      },
      {
        "id": 9,
        "question": "คำสั่งใดสร้าง object จาก class Dog?",
        "choices": [
          {
            "key": "ก",
            "text": "dog = Dog.new()"
          },
          {
            "key": "ข",
            "text": "dog = create Dog()"
          },
          {
            "key": "ค",
            "text": "dog = Dog()"
          },
          {
            "key": "ง",
            "text": "dog := Dog()"
          }
        ],
        "answer": "ค",
        "explanation": "เรียกชื่อ class พร้อม () เพื่อสร้าง instance: dog = Dog()"
      },
      {
        "id": 10,
        "question": "__str__ method ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "แปลงเป็นตัวเลข"
          },
          {
            "key": "ข",
            "text": "กำหนด string representation เมื่อ print(object)"
          },
          {
            "key": "ค",
            "text": "ลบ object"
          },
          {
            "key": "ง",
            "text": "copy object"
          }
        ],
        "answer": "ข",
        "explanation": "__str__ กำหนดว่าเมื่อ print() หรือ str() object จะแสดงอะไร"
      },
      {
        "id": 11,
        "question": "Class variable ต่างจาก Instance variable อย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ไม่ต่างกัน"
          },
          {
            "key": "ข",
            "text": "Class variable ใช้ร่วมกันทุก instance, Instance variable เป็นของ object แต่ละตัว"
          },
          {
            "key": "ค",
            "text": "Instance variable ต้องประกาศนอก class"
          },
          {
            "key": "ง",
            "text": "Class variable ไม่สามารถแก้ไขได้"
          }
        ],
        "answer": "ข",
        "explanation": "Class variable นิยามนอก __init__ ใช้ร่วมกันทุก instance ส่วน instance variable กำหนดใน __init__ ใช้แยกกัน"
      },
      {
        "id": 12,
        "question": "super() ใน Python ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "สร้าง class ใหม่"
          },
          {
            "key": "ข",
            "text": "เรียก method หรือ constructor จาก parent class"
          },
          {
            "key": "ค",
            "text": "ลบ parent class"
          },
          {
            "key": "ง",
            "text": "แสดงชื่อ parent class"
          }
        ],
        "answer": "ข",
        "explanation": "super() ใช้เรียก method จาก parent class เช่น super().__init__() เรียก constructor ของ parent"
      },
      {
        "id": 13,
        "question": "Abstract class ใน Python คืออะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "class ที่ไม่มี method"
          },
          {
            "key": "ข",
            "text": "class ที่กำหนด interface โดยไม่ implement ใช้เป็น blueprint"
          },
          {
            "key": "ค",
            "text": "class ที่ไม่มี attribute"
          },
          {
            "key": "ง",
            "text": "class พิเศษของ Python"
          }
        ],
        "answer": "ข",
        "explanation": "Abstract class กำหนดโครงสร้าง (interface) ที่ subclass ต้องไป implement ใช้กับ abc module"
      },
      {
        "id": 14,
        "question": "isinstance(obj, ClassName) ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "สร้าง object"
          },
          {
            "key": "ข",
            "text": "ตรวจสอบว่า object เป็น instance ของ class นั้นหรือไม่"
          },
          {
            "key": "ค",
            "text": "ลบ object"
          },
          {
            "key": "ง",
            "text": "เรียก method"
          }
        ],
        "answer": "ข",
        "explanation": "isinstance() ตรวจสอบชนิดของ object คืน True ถ้า obj เป็น instance ของ ClassName หรือ subclass"
      },
      {
        "id": 15,
        "question": "Private attribute ใน Python ใช้ _ หรือ __ นำหน้า ความหมายต่างกันอย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "ไม่ต่างกัน"
          },
          {
            "key": "ข",
            "text": "_x = convention ว่า private, __x = name mangling จริงๆ"
          },
          {
            "key": "ค",
            "text": "__x ลบได้ _x ลบไม่ได้"
          },
          {
            "key": "ง",
            "text": "_x เป็น method __x เป็น attribute"
          }
        ],
        "answer": "ข",
        "explanation": "_x เป็น convention บอกว่าใช้ภายใน, __x Python จะ name mangle เป็น _ClassName__x ทำให้ access จากภายนอกยากขึ้น"
      },
      {
        "id": 16,
        "question": "Composition ต่างจาก Inheritance อย่างไร?",
        "choices": [
          {
            "key": "ก",
            "text": "เหมือนกัน"
          },
          {
            "key": "ข",
            "text": "Composition = has-a (มี object อื่นเป็นส่วนประกอบ), Inheritance = is-a (เป็น subtype)"
          },
          {
            "key": "ค",
            "text": "Composition เร็วกว่า"
          },
          {
            "key": "ง",
            "text": "Inheritance ใช้ได้กับทุก class"
          }
        ],
        "answer": "ข",
        "explanation": "Inheritance: Dog is-a Animal, Composition: Car has-a Engine (object ของ class Engine อยู่ภายใน Car)"
      },
      {
        "id": 17,
        "question": "@property decorator ใน Python ใช้ทำอะไร?",
        "choices": [
          {
            "key": "ก",
            "text": "สร้าง class method"
          },
          {
            "key": "ข",
            "text": "ทำให้ method เรียกได้เหมือน attribute (getter)"
          },
          {
            "key": "ค",
            "text": "ลบ attribute"
          },
          {
            "key": "ง",
            "text": "สร้าง static method"
          }
        ],
        "answer": "ข",
        "explanation": "@property ทำให้ method กลายเป็น getter ที่เรียกได้โดยไม่ต้องมี () เช่น obj.name แทน obj.get_name()"
      },
      {
        "id": 18,
        "question": "Multiple Inheritance ใน Python หมายถึง?",
        "choices": [
          {
            "key": "ก",
            "text": "สร้าง object หลายตัว"
          },
          {
            "key": "ข",
            "text": "class สืบทอดจาก parent class มากกว่าหนึ่ง"
          },
          {
            "key": "ค",
            "text": "method หลายตัวชื่อเดียวกัน"
          },
          {
            "key": "ง",
            "text": "สืบทอดหลายชั้น"
          }
        ],
        "answer": "ข",
        "explanation": "Multiple Inheritance คือ class ที่สืบทอดจาก parent หลาย class เช่น class C(A, B):"
      },
      {
        "id": 19,
        "question": "__len__ method ในclass จะถูกเรียกเมื่อไหร่?",
        "choices": [
          {
            "key": "ก",
            "text": "เรียก len(obj)"
          },
          {
            "key": "ข",
            "text": "เรียก str(obj)"
          },
          {
            "key": "ค",
            "text": "สร้าง object"
          },
          {
            "key": "ง",
            "text": "ลบ object"
          }
        ],
        "answer": "ก",
        "explanation": "__len__ เป็น dunder method ที่ Python เรียกเมื่อใช้ len(obj) กับ object ของ class นั้น"
      },
      {
        "id": 20,
        "question": "ข้อใดคือข้อดีหลักของ OOP?",
        "choices": [
          {
            "key": "ก",
            "text": "โปรแกรมทำงานเร็วกว่า"
          },
          {
            "key": "ข",
            "text": "โค้ดนำกลับมาใช้ได้ บำรุงรักษาง่าย และจำลองโลกจริงได้"
          },
          {
            "key": "ค",
            "text": "เขียนโค้ดน้อยกว่าเสมอ"
          },
          {
            "key": "ง",
            "text": "ไม่ต้องเขียน function"
          }
        ],
        "answer": "ข",
        "explanation": "OOP มีข้อดีหลัก: Reusability, Maintainability, Extensibility, และ Abstraction"
      }
    ]
  }
];

export function getExamByModuleId(moduleId: string): ExamData | undefined {
  return exams.find((e) => e.moduleId === moduleId);
}
