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
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
}

// --- Python code detection heuristics ---
const PY_KEYWORDS = /^(def |class |if |elif |else:|for |while |try:|except |except:|finally:|with |import |from |return |return$|yield |raise |pass$|break$|continue$|lambda )/;
const PY_BUILTINS = /^(print|input|len|range|int|float|str|bool|list|dict|set|tuple|type|open|sorted|map|filter|enumerate|zip|super|isinstance|round|abs|min|max|sum)\s*\(/;
const PY_ASSIGNMENT = /^[a-zA-Z_][\w.]*(?:\[.*?\])?\s*[+\-*\/]?=\s/;
const PY_METHOD_CALL = /^[a-zA-Z_][\w.]*\.[a-zA-Z_]\w*\(/;
const PY_FUNC_CALL = /^[a-zA-Z_]\w*\(.*\)/;
const PY_COMMENT = /^#\s/;
const PY_INDENTED = /^ {4,}/;
const PY_DECORATOR = /^@\w/;
const PY_OUTPUT_COMMENT = /^#\s*(ผลลัพธ์|Output|เรียกใช้|result|ตัวอย่าง)/i;
const PY_TRIPLE_QUOTE = /^('''|""")/;
const THAI_HEAVY = /[\u0E00-\u0E7F]/g;
const DASH_EXPLAIN = /\s*[—–]\s+/;

function isPythonCode(rawLine) {
  const line = rawLine.trim();
  if (!line) return false;

  // Definitely code: indented
  if (PY_INDENTED.test(rawLine)) return true;

  // Skip lines with — explanation pattern (like "def — keyword บอกว่า")
  if (DASH_EXPLAIN.test(line)) return false;

  // Python keywords at start
  if (PY_KEYWORDS.test(line)) return true;

  // Decorators
  if (PY_DECORATOR.test(line)) return true;

  // Built-in function calls
  if (PY_BUILTINS.test(line)) return true;

  // Comment lines (# xxx)
  if (PY_COMMENT.test(line)) {
    // Make sure it's not a lone Thai heading-like comment
    const thaiCount = (line.match(THAI_HEAVY) || []).length;
    const totalLen = line.length;
    // If the comment has code-like content or is mixed, treat as code
    if (thaiCount < totalLen * 0.6) return true;
    // Even Thai-heavy comments after # are Python comments in code context
    return true;
  }

  // Assignment pattern (x = 5, name = 'Alice')
  if (PY_ASSIGNMENT.test(line)) {
    const thaiCount = (line.match(THAI_HEAVY) || []).length;
    // Allow Thai in comments after #
    const beforeHash = line.split('#')[0];
    const thaiInCode = (beforeHash.match(THAI_HEAVY) || []).length;
    if (thaiInCode < beforeHash.length * 0.3) return true;
  }

  // Method calls (obj.method())
  if (PY_METHOD_CALL.test(line)) return true;

  // General function calls - allow Thai in comments after #
  if (PY_FUNC_CALL.test(line)) {
    const beforeHash = line.split('#')[0].trim();
    const thaiInCode = (beforeHash.match(THAI_HEAVY) || []).length;
    if (thaiInCode < beforeHash.length * 0.3) return true;
  }

  // Lines that look like output in interactive mode: >>> 
  if (line.startsWith('>>> ') || line.startsWith('... ')) return true;

  // pip install commands
  if (/^!?pip\s+install\b/.test(line)) return true;

  // Lone brackets / closing syntax
  if (/^[\]\)\}]\s*$/.test(line)) return true;

  // Jupyter magic commands
  if (line.startsWith('!') && /^![a-zA-Z]/.test(line)) return true;

  // Lines that are short and look like code expressions (no Thai before #)
  if (line.includes('#') && !DASH_EXPLAIN.test(line)) {
    const beforeHash = line.split('#')[0].trim();
    if (beforeHash.length > 0) {
      const thaiInCode = (beforeHash.match(THAI_HEAVY) || []).length;
      // If the part before # is pure code (no Thai)
      if (thaiInCode === 0 && /[a-zA-Z_()[\]{}=+\-*/.,'"]/.test(beforeHash)) return true;
    }
  }

  return false;
}

function textToMarkdown(rawText, title, subtitle, isLab) {
  // Keep original lines (preserve indentation for code detection)
  const rawLines = rawText.split('\n');
  // Also trim for content analysis
  const trimLines = rawLines.map(l => l.trim());

  // Filter header block
  const startIdx = trimLines.findIndex((l, i) => {
    if (i < 35) return false;
    return l.length > 0;
  });

  // Skip header lines
  const filteredPairs = []; // [{raw, trim}]
  for (let i = 0; i < rawLines.length; i++) {
    const t = trimLines[i];
    if (i < 35 && (
      t.includes('อาจารย์สารายุทธ') || t.includes('สารายุทธ') ||
      t.includes('ภาควิชาคอมพิวเตอร์') ||
      t.includes('ปีการศึกษา 2567') || t.includes('ปีการศึกษา 2568') ||
      t.includes('สารบัญ') || t.includes('EN-001-002') ||
      t.includes('━') || t.includes('──') ||
      (t.startsWith('โมดูลที่') && t.length < 15) ||
      (t.startsWith('ใบงานที่') && t.length < 15) ||
      t === title || t === subtitle
    )) continue;
    filteredPairs.push({ raw: rawLines[i], trim: t });
  }

  // Classify each line
  const classified = filteredPairs.map(({ raw, trim }) => {
    if (trim === '') return { text: '', raw: '', isCode: false, isEmpty: true };
    const isCode = isPythonCode(raw);
    return { text: trim, raw: raw, isCode, isEmpty: false };
  });

  // Build markdown output
  const mdLines = [];
  let inCodeBlock = false;

  for (let i = 0; i < classified.length; i++) {
    const { text, isCode, isEmpty } = classified[i];

    // Handle empty lines
    if (isEmpty) {
      if (inCodeBlock) {
        // Check if code continues after blank line(s)
        let nextNonEmpty = -1;
        for (let j = i + 1; j < classified.length && j <= i + 3; j++) {
          if (!classified[j].isEmpty) { nextNonEmpty = j; break; }
        }
        if (nextNonEmpty >= 0 && classified[nextNonEmpty].isCode) {
          // Keep blank line inside code block
          mdLines.push('');
          continue;
        } else {
          // End code block
          mdLines.push('```');
          mdLines.push('');
          inCodeBlock = false;
          continue;
        }
      }
      mdLines.push('');
      continue;
    }

    // Detect section headers
    const mainSection = text.match(/^(\d+)\.\s+(.+)$/);
    const subSection = text.match(/^(\d+\.\d+)\s+(.+)$/);
    const labExercise = text.match(/^ข้อที่\s*\d+[：:：]?\s*(.+)$/);

    if ((mainSection && text.length < 100) || (subSection && text.length < 100) || labExercise) {
      if (inCodeBlock) {
        mdLines.push('```');
        mdLines.push('');
        inCodeBlock = false;
      }
      if (mainSection) mdLines.push(`\n## ${text}`);
      else if (subSection) mdLines.push(`\n### ${text}`);
      else mdLines.push(`\n### ${text}`);
      continue;
    }

    // Code line
    if (isCode) {
      if (!inCodeBlock) {
        mdLines.push('```python');
        inCodeBlock = true;
      }
      // Preserve original indentation for code
      mdLines.push(classified[i].raw.trimEnd());
      continue;
    }

    // Regular text line
    if (inCodeBlock) {
      mdLines.push('```');
      mdLines.push('');
      inCodeBlock = false;
    }
    mdLines.push(text);
  }

  // Close any open code block
  if (inCodeBlock) {
    mdLines.push('```');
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
