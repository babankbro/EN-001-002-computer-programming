const mammoth = require('mammoth');
const fs = require('fs');
const path = require('path');

const EXAM_DIR = path.join(__dirname, '..', 'content', 'study_materials', 'exam');

const examFiles = [
  { file: 'Exam_01_Getting_Started.docx', moduleId: '01', title: 'Getting Started with Python', titleTh: 'เริ่มต้นกับภาษาไพทอน' },
  { file: 'Exam_02_Variables_Types.docx', moduleId: '02', title: 'Variables, Types & Memory', titleTh: 'ตัวแปร ชนิดข้อมูล และหน่วยความจำ' },
  { file: 'Exam_03_Flow_Control.docx', moduleId: '03', title: 'Flow Control', titleTh: 'การควบคุมการทำงานของโปรแกรม' },
  { file: 'Exam_04_Functions.docx', moduleId: '04', title: 'Functions', titleTh: 'ฟังก์ชัน' },
  { file: 'Exam_05_TopDown_Dictionary.docx', moduleId: '05', title: 'Top-Down Design & Dictionary', titleTh: 'การออกแบบจากบนลงล่างและดิกชันนารี' },
  { file: 'Exam_06_Data_CSV.docx', moduleId: '06', title: 'Data & CSV', titleTh: 'การจัดการข้อมูลและไฟล์ CSV' },
  { file: 'Exam_07_IoT.docx', moduleId: '07', title: 'Internet of Things (IoT)', titleTh: 'อินเตอร์เน็ตของสรรพสิ่ง' },
  { file: 'Exam_08_Class_Objects.docx', moduleId: '08', title: 'Class and Objects (OOP)', titleTh: 'คลาสและวัตถุ' },
];

// Map Thai choice letters to keys
const CHOICE_MAP = { 'ก': 'ก', 'ข': 'ข', 'ค': 'ค', 'ง': 'ง' };

function parseExam(rawText) {
  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);

  const questions = [];
  const answerKeys = {};
  const explanations = {};

  let mode = 'questions';
  let currentQ = null;

  // For answer key parsing: collect number blocks and answer blocks
  let answerNumbers = [];
  let answerLetters = [];
  let collectingNumbers = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Detect answer key section (second occurrence or the standalone "เฉลยข้อสอบ")
    if (line === 'เฉลยข้อสอบ' || (line.includes('เฉลยข้อสอบ') && !line.includes('คำอธิบาย') && !line.includes('Answer Key'))) {
      if (mode === 'questions') {
        // First hit might be "เฉลยข้อสอบ (Answer Key)" - skip, wait for standalone
      }
      mode = 'answers';
      answerNumbers = [];
      answerLetters = [];
      continue;
    }

    if (line.includes('เฉลยข้อสอบ (Answer Key)')) {
      mode = 'answers';
      continue;
    }

    if (line.includes('คำอธิบายเฉลย')) {
      // Flush any remaining answer pairs
      if (answerNumbers.length > 0 && answerLetters.length > 0) {
        const count = Math.min(answerNumbers.length, answerLetters.length);
        for (let k = 0; k < count; k++) {
          answerKeys[answerNumbers[k]] = answerLetters[k];
        }
      }
      mode = 'explanations';
      continue;
    }

    if (mode === 'questions') {
      const qMatch = line.match(/^ข้อที่\s*(\d+)\.\s*(.+)/);
      if (qMatch) {
        if (currentQ) questions.push(currentQ);
        currentQ = {
          id: parseInt(qMatch[1]),
          question: qMatch[2].trim(),
          choices: [],
        };
        continue;
      }

      const cMatch = line.match(/^([กขคง])\.\s+(.+)/);
      if (cMatch && currentQ) {
        currentQ.choices.push({
          key: cMatch[1],
          text: cMatch[2].trim(),
        });
        continue;
      }

      if (currentQ && currentQ.choices.length === 0 && line.length > 0 &&
          !line.startsWith('คำชี้แจง') && !line.startsWith('วิชา') &&
          !line.startsWith('คะแนน') && !line.startsWith('ชื่อ') &&
          !line.startsWith('รหัส') && !line.startsWith('แบบทดสอบ') &&
          !line.startsWith('Module')) {
        currentQ.question += ' ' + line;
      }
    }

    if (mode === 'answers') {
      // Lines are individual: either a number or a Thai letter
      // Numbers come in a block (1,2,3...10), then answers (ข,ข,ค...)
      // Then another block (11,12...20), then answers again
      if (/^\d+$/.test(line)) {
        // If we were collecting answers and now see a number, flush the pair
        if (answerLetters.length > 0 && answerNumbers.length > 0) {
          const count = Math.min(answerNumbers.length, answerLetters.length);
          for (let k = 0; k < count; k++) {
            answerKeys[answerNumbers[k]] = answerLetters[k];
          }
          answerNumbers = [];
          answerLetters = [];
        }
        answerNumbers.push(parseInt(line));
      } else if (/^[กขคง]$/.test(line)) {
        answerLetters.push(line);
      }
      // Skip other lines (module title, etc.)
    }

    if (mode === 'explanations') {
      const expMatch = line.match(/^ข้อ\s*(\d+)\.\s*ตอบ\s*([กขคง])\s*[—\-–]\s*(.+)/);
      if (expMatch) {
        explanations[parseInt(expMatch[1])] = expMatch[3].trim();
      }
    }
  }

  if (currentQ) questions.push(currentQ);

  // Flush final answer block
  if (answerNumbers.length > 0 && answerLetters.length > 0) {
    const count = Math.min(answerNumbers.length, answerLetters.length);
    for (let k = 0; k < count; k++) {
      answerKeys[answerNumbers[k]] = answerLetters[k];
    }
  }

  // Merge answers and explanations into questions
  for (const q of questions) {
    q.answer = answerKeys[q.id] || '';
    q.explanation = explanations[q.id] || '';
  }

  return questions;
}

(async () => {
  const allExams = [];

  for (const exam of examFiles) {
    const filePath = path.join(EXAM_DIR, exam.file);
    console.log(`Parsing ${exam.file}...`);
    try {
      const result = await mammoth.extractRawText({ path: filePath });
      const questions = parseExam(result.value);
      console.log(`  Found ${questions.length} questions, ${questions.filter(q => q.answer).length} with answers`);

      // Debug: show questions without answers
      const noAnswer = questions.filter(q => !q.answer);
      if (noAnswer.length > 0) {
        console.log(`  Missing answers for: ${noAnswer.map(q => q.id).join(', ')}`);
      }

      allExams.push({
        moduleId: exam.moduleId,
        title: exam.title,
        titleTh: exam.titleTh,
        totalQuestions: 20,
        timeMinutes: 30,
        questions,
      });
    } catch (e) {
      console.error(`  Error: ${e.message}`);
    }
  }

  // Generate TypeScript file
  let ts = `// Auto-generated from DOCX exam files - DO NOT EDIT MANUALLY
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

export const exams: ExamData[] = ${JSON.stringify(allExams, null, 2)};

export function getExamByModuleId(moduleId: string): ExamData | undefined {
  return exams.find((e) => e.moduleId === moduleId);
}
`;

  const outPath = path.join(__dirname, '..', 'lib', 'exam-data.ts');
  fs.writeFileSync(outPath, ts, 'utf8');
  console.log(`\nGenerated: ${outPath}`);
  console.log(`Total exams: ${allExams.length}`);
})();
