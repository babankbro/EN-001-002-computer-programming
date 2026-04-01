export interface ModuleData {
  id: string;
  titleTh: string;
  titleEn: string;
  description: string;
  moduleFile: string;
  labFile: string;
  slideFile: string;
  labPdfFile: string;
  reviewSheet: string;
  icon: string;
  color: string;
}

export const modules: ModuleData[] = [
  {
    id: "01",
    titleTh: "เริ่มต้นเขียนโปรแกรม",
    titleEn: "Get Started with Python",
    description:
      "การติดตั้ง Python และเขียนโปรแกรมเบื้องต้น รู้จักกับ IDE และการรันโปรแกรมแรก",
    moduleFile: "Module_01_Getting_Started_Python.docx",
    labFile: "Lab_01_Getting_Started.docx",
    slideFile: "01 Get Started .pdf",
    labPdfFile:
      "ใบงานที่ 01  การติดตั้งเเละเขียนโปรเเกรมเบื้องต้น.pdf",
    reviewSheet: "review_sheet_01.html",
    icon: "Rocket",
    color: "blue",
  },
  {
    id: "02",
    titleTh: "ตัวแปร ชนิดข้อมูล และคณิตศาสตร์",
    titleEn: "Variable, Type, Memory & Basic Math",
    description:
      "เรียนรู้ตัวแปร ชนิดข้อมูลพื้นฐาน หน่วยความจำ และการคำนวณทางคณิตศาสตร์",
    moduleFile: "Module_02_Variable_Type_Memory.docx",
    labFile: "Lab_02_Variable_DataTypes.docx",
    slideFile: "02 Variable, Type, Memory Basic Math.pdf",
    labPdfFile:
      "ใบงานที่ 02  ชนิดของข้อมูลเเละการคำนวณทางคณิตศาตร์.pdf",
    reviewSheet: "review_sheet_02.html",
    icon: "Variable",
    color: "green",
  },
  {
    id: "03",
    titleTh: "การควบคุมการไหลของโปรแกรม",
    titleEn: "Flow Control",
    description:
      "เงื่อนไข if-else, การวนลูป for/while และการควบคุมการทำงานของโปรแกรม",
    moduleFile: "Module_03_Flow_Control.docx",
    labFile: "Lab_03_Flow_Control.docx",
    slideFile: "03 Flow control.pdf",
    labPdfFile:
      "ใบงานที่ 03  การควบคุมไหลของโปรเเกรม (Flow Control).pdf",
    reviewSheet: "review_sheet_03.html",
    icon: "GitBranch",
    color: "yellow",
  },
  {
    id: "04",
    titleTh: "ฟังก์ชัน",
    titleEn: "Functions",
    description:
      "การสร้างและเรียกใช้ฟังก์ชัน พารามิเตอร์ การคืนค่า และการนำกลับมาใช้ใหม่",
    moduleFile: "Module_04_Functions.docx",
    labFile: "Lab_04_Functions.docx",
    slideFile: "04 Functions.pdf",
    labPdfFile: "ใบงานที่ 04  ฟังก์ชัน (Function).pdf",
    reviewSheet: "review_sheet_04.html",
    icon: "Braces",
    color: "red",
  },
  {
    id: "05",
    titleTh: "การออกแบบจากบนลงล่าง",
    titleEn: "Top-Down Design & Program",
    description:
      "หลักการออกแบบโปรแกรมจากบนลงล่าง การแบ่งปัญหาย่อย และ Dictionary",
    moduleFile: "Module_05_TopDown_Dictionary.docx",
    labFile: "Lab_05_TopDown_Design.docx",
    slideFile: "05 Top-Down Design and Program.pdf",
    labPdfFile:
      "ใบงานที่ 05 การออกเเบบจากบนลงล่าง (Top-Down Design).pdf",
    reviewSheet: "review_sheet_05.html",
    icon: "Network",
    color: "purple",
  },
  {
    id: "06",
    titleTh: "การจัดการข้อมูลและไฟล์",
    titleEn: "Work with Data & File CSV",
    description:
      "การจัดการข้อมูลตาราง List, การอ่านและเขียนไฟล์ CSV เบื้องต้น",
    moduleFile: "Module_06_Data_CSV.docx",
    labFile: "Lab_06_Data_CSV.docx",
    slideFile: "06 Work with data and file csv.pdf",
    labPdfFile:
      "ใบงานที่ 06 การจัดการข้อมูลตารางเเละอ่านไฟล์เบื้องต้น (Data table and read file).pdf",
    reviewSheet: "review_sheet_06.html",
    icon: "Database",
    color: "teal",
  },
  {
    id: "07",
    titleTh: "อินเทอร์เน็ตของสรรพสิ่ง",
    titleEn: "Internet of Things (IoT)",
    description:
      "แนวคิด IoT การเชื่อมต่ออุปกรณ์ เซ็นเซอร์ และการประยุกต์ใช้ Python กับ IoT",
    moduleFile: "Module_07_IoT.docx",
    labFile: "Lab_07_IoT.docx",
    slideFile: "07 IoT.pdf",
    labPdfFile:
      "ใบงานที่ 07 อินเตอร์เน็ตของสรรพสิ่ง (Internet of Thing).pdf",
    reviewSheet: "review_sheet_07.html",
    icon: "Wifi",
    color: "indigo",
  },
  {
    id: "08",
    titleTh: "คลาสและวัตถุ",
    titleEn: "Class and Objects",
    description:
      "แนวคิด OOP การสร้างคลาส ออบเจกต์ เมธอด และการสืบทอดเบื้องต้น",
    moduleFile: "Module_08_Class_Objects.docx",
    labFile: "Lab_08_Class_Objects.docx",
    slideFile: "08 Class and Objects.pdf",
    labPdfFile:
      "ใบงานที่ 08 คลาสเเละวัตถุ (Class and Objects).pdf",
    reviewSheet: "review_sheet_08.html",
    icon: "Box",
    color: "rose",
  },
];

export function getModuleById(id: string): ModuleData | undefined {
  return modules.find((m) => m.id === id);
}
