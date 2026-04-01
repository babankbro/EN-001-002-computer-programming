const mammoth = require('mammoth');
const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.join(__dirname, '..', 'content');
const STUDY_DIR = path.join(CONTENT_DIR, 'study_materials');
const MODULES_DIR = path.join(CONTENT_DIR, 'modules');
const LABS_DIR = path.join(CONTENT_DIR, 'labs');

fs.mkdirSync(MODULES_DIR, { recursive: true });
fs.mkdirSync(LABS_DIR, { recursive: true });

const AUTHOR = 'ผศ.ดร. สรายุทธ กรวิรัตน์ | สาขาวิชาวิศวกรรมคอมพิวเตอร์ | ปีการศึกษา 2568';

function cleanText(text) {
  // Remove repeated blank lines
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
}

function textToMarkdown(rawText, title, subtitle, isLab) {
  const lines = rawText.split('\n').map(l => l.trim());
  const filtered = lines.filter((l, i) => {
    // Skip header block (first ~30 lines with title/author info from DOCX)
    if (i < 35 && (
      l.includes('อาจารย์สารายุทธ') ||
      l.includes('สารายุทธ') ||
      l.includes('ภาควิชาคอมพิวเตอร์') ||
      l.includes('ปีการศึกษา 2567') ||
      l.includes('ปีการศึกษา 2568') ||
      l.includes('สารบัญ') ||
      l.includes('EN-001-002') ||
      l.includes('━') ||
      l.includes('──') ||
      (l.startsWith('โมดูลที่') && l.length < 15) ||
      (l.startsWith('ใบงานที่') && l.length < 15) ||
      l === title ||
      l === subtitle
    )) return false;
    return true;
  });

  // Build markdown with proper heading detection
  const mdLines = [];
  let inCodeBlock = false;

  for (let i = 0; i < filtered.length; i++) {
    const line = filtered[i];

    // Detect section headers: lines like "1. xxxx" or "1.1 xxxx" or "ข้อที่ N:"
    const mainSection = line.match(/^(\d+)\.\s+(.+)$/);
    const subSection = line.match(/^(\d+\.\d+)\s+(.+)$/);
    const labExercise = line.match(/^ข้อที่\s*\d+[：:：]?\s*(.+)$/);

    if (mainSection && line.length < 80) {
      mdLines.push(`\n## ${line}`);
    } else if (subSection && line.length < 80) {
      mdLines.push(`\n### ${line}`);
    } else if (labExercise) {
      mdLines.push(`\n### ${line}`);
    } else {
      mdLines.push(line);
    }
  }

  const body = mdLines.join('\n');
  const prefix = isLab ? 'ใบงาน' : 'บทที่';
  return `# ${prefix}: ${title}\n\n> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  \n> ${AUTHOR}\n\n---\n\n${cleanText(body)}`;
}

const moduleFiles = [
  ['Module_01_Getting_Started_Python', 'Getting Started Python', 'เริ่มต้นกับ Python'],
  ['Module_02_Variable_Type_Memory', 'Variable, Type, Memory & Basic Math', 'ตัวแปร ชนิดข้อมูล หน่วยความจำ'],
  ['Module_03_Flow_Control', 'Flow Control', 'การควบคุมการไหลของโปรแกรม'],
  ['Module_04_Functions', 'Functions', 'ฟังก์ชัน'],
  ['Module_05_TopDown_Dictionary', 'Top-Down Design & Dictionary', 'การออกแบบจากบนลงล่างและดิกชันนารี'],
  ['Module_06_Data_CSV', 'Work with Data and File CSV', 'การจัดการข้อมูลและไฟล์ CSV'],
  ['Module_07_IoT', 'IoT Internet of Things', 'อินเตอร์เน็ตของสรรพสิ่ง'],
  ['Module_08_Class_Objects', 'Class and Objects (OOP)', 'คลาสและวัตถุ'],
];

const labFiles = [
  ['Lab_01_Getting_Started', 'Lab 1: Getting Started Python', 'การติดตั้งและเขียนโปรแกรมเบื้องต้น'],
  ['Lab_02_Variable_DataTypes', 'Lab 2: Variable & Data Types', 'ตัวแปรและชนิดข้อมูล'],
  ['Lab_03_Flow_Control', 'Lab 3: Flow Control', 'การควบคุมการไหลของโปรแกรม'],
  ['Lab_04_Functions', 'Lab 4: Functions', 'ฟังก์ชัน'],
  ['Lab_05_TopDown_Design', 'Lab 5: Top-Down Design', 'การออกแบบจากบนลงล่าง'],
  ['Lab_06_Data_CSV', 'Lab 6: Data & CSV', 'การจัดการข้อมูลและไฟล์ CSV'],
  ['Lab_07_IoT', 'Lab 7: IoT', 'อินเตอร์เน็ตของสรรพสิ่ง'],
  ['Lab_08_Class_Objects', 'Lab 8: Class & Objects', 'คลาสและวัตถุ'],
];

(async () => {
  console.log('Generating module markdown files...');
  for (let idx = 0; idx < moduleFiles.length; idx++) {
    const [file, title, subtitle] = moduleFiles[idx];
    const num = String(idx + 1).padStart(2, '0');
    const srcPath = path.join(STUDY_DIR, file + '.docx');
    const outPath = path.join(MODULES_DIR, `module-${num}.md`);
    // Skip module-01 since we already created it manually
    if (idx === 0 && fs.existsSync(outPath)) {
      console.log(`  [skip] ${outPath} (already exists)`);
      continue;
    }
    try {
      const result = await mammoth.extractRawText({ path: srcPath });
      const md = textToMarkdown(result.value, title, subtitle, false);
      fs.writeFileSync(outPath, md, 'utf8');
      console.log(`  [ok] ${outPath}`);
    } catch (e) {
      console.error(`  [err] ${file}: ${e.message}`);
    }
  }

  console.log('Generating lab markdown files...');
  for (let idx = 0; idx < labFiles.length; idx++) {
    const [file, title, subtitle] = labFiles[idx];
    const num = String(idx + 1).padStart(2, '0');
    const srcPath = path.join(STUDY_DIR, file + '.docx');
    const outPath = path.join(LABS_DIR, `lab-${num}.md`);
    try {
      const result = await mammoth.extractRawText({ path: srcPath });
      const md = textToMarkdown(result.value, title, subtitle, true);
      fs.writeFileSync(outPath, md, 'utf8');
      console.log(`  [ok] ${outPath}`);
    } catch (e) {
      console.error(`  [err] ${file}: ${e.message}`);
    }
  }

  console.log('Done!');
})();
