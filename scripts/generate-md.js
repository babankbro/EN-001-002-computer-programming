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

// ===================== Helpers =====================

function decodeHtml(s) {
  return s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
}

function stripTags(s) { return decodeHtml(s.replace(/<[^>]+>/g, '')); }

function cleanMd(text) {
  return text.replace(/\r\n/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim();
}

// =============== Python code detection ===============

const THAI = /[\u0E00-\u0E7F]/g;

function isPythonCode(line) {
  const t = line.trim();
  if (!t) return false;

  // Indented (4+ spaces) → code body
  if (/^ {4,}/.test(line)) return true;

  // Explanation pattern "xxx — yyy" → NOT code
  if (/\s*[—–]\s+/.test(t)) return false;

  // Python keywords (but skip if the line has heavy Thai content — it's a description)
  if (/^(def |class |if |elif |else:|for |while |try:|except|finally:|with |import |from |return |return$|yield |raise |pass$|break$|continue$|lambda )/.test(t)) {
    const thaiCount = (t.match(THAI) || []).length;
    if (thaiCount > t.length * 0.3) return false; // Thai-heavy → description, not code
    return true;
  }

  // Decorators
  if (/^@\w/.test(t)) return true;

  // Built-in calls
  if (/^(print|input|len|range|int|float|str|bool|list|dict|set|tuple|type|open|sorted|map|filter|enumerate|zip|super|isinstance|round|abs|min|max|sum)\s*\(/.test(t)) return true;

  // Comment lines
  if (/^#\s/.test(t)) return true;

  // Assignment (allow dotted names, allow Thai only in # comment part)
  if (/^[a-zA-Z_][\w.]*(?:\[.*?\])?\s*[+\-*\/]?=\s/.test(t)) {
    const before = t.split('#')[0];
    if (((before.match(THAI) || []).length) < before.length * 0.3) return true;
  }

  // Method call: obj.method(
  if (/^[a-zA-Z_][\w.]*\.[a-zA-Z_]\w*\(/.test(t)) return true;

  // Function call (low-Thai)
  if (/^[a-zA-Z_]\w*\(.*\)/.test(t)) {
    const before = t.split('#')[0].trim();
    if (((before.match(THAI) || []).length) < before.length * 0.3) return true;
  }

  // REPL
  if (t.startsWith('>>> ') || t.startsWith('... ')) return true;

  // pip / jupyter
  if (/^!?pip\s+install\b/.test(t)) return true;
  if (/^![a-zA-Z]/.test(t)) return true;

  // Lone bracket
  if (/^[\]\)\}]\s*$/.test(t)) return true;

  // Code expression before # comment (no Thai in code part)
  if (t.includes('#') && !/[—–]/.test(t)) {
    const before = t.split('#')[0].trim();
    if (before.length > 0 && ((before.match(THAI) || []).length) === 0 &&
        /[a-zA-Z_()[\]{}=+\-*/.,'"]/.test(before)) return true;
  }

  return false;
}

// ============= HTML → element list parser =============

function parseHtml(html) {
  const els = [];
  let pos = 0;
  const len = html.length;

  while (pos < len) {
    // skip whitespace between tags
    if (html[pos] !== '<') { pos++; continue; }

    // TABLE
    if (html.startsWith('<table', pos)) {
      const end = html.indexOf('</table>', pos);
      if (end >= 0) {
        els.push({ type: 'table', html: html.substring(pos, end + 8) });
        pos = end + 8; continue;
      }
    }

    // HEADING h1-h6
    const hm = html.substring(pos).match(/^<h(\d)>([\s\S]*?)<\/h\1>/);
    if (hm) {
      els.push({ type: 'heading', level: +hm[1], text: stripTags(hm[2]).trim() });
      pos += hm[0].length; continue;
    }

    // LIST ul/ol
    const lm = html.substring(pos).match(/^<(ul|ol)>([\s\S]*?)<\/\1>/);
    if (lm) {
      const items = [];
      const liRe = /<li>([\s\S]*?)<\/li>/g; let li;
      while ((li = liRe.exec(lm[2])) !== null) items.push(stripTags(li[1]).trim());
      els.push({ type: 'list', ordered: lm[1] === 'ol', items });
      pos += lm[0].length; continue;
    }

    // PARAGRAPH
    const pm = html.substring(pos).match(/^<p>([\s\S]*?)<\/p>/);
    if (pm) {
      // Preserve leading spaces for indentation detection
      const raw = decodeHtml(pm[1].replace(/<[^>]+>/g, ''));
      els.push({ type: 'p', text: raw });
      pos += pm[0].length; continue;
    }

    pos++;
  }
  return els;
}

// ============= Table → markdown =============

function tableToMd(tableHtml) {
  const rows = [];
  const trRe = /<tr>([\s\S]*?)<\/tr>/g; let tr;
  while ((tr = trRe.exec(tableHtml)) !== null) {
    const cells = [];
    const tdRe = /<td>([\s\S]*?)<\/td>/g; let td;
    while ((td = tdRe.exec(tr[1])) !== null) {
      let cell = stripTags(td[1]).trim().replace(/\n/g, ' ');
      // Wrap code-like cell content in backticks
      if (isPythonCode(cell) && cell.length < 60) cell = '`' + cell + '`';
      cells.push(cell);
    }
    if (cells.length) rows.push(cells);
  }
  if (!rows.length) return '';

  const cols = Math.max(...rows.map(r => r.length));
  rows.forEach(r => { while (r.length < cols) r.push(''); });

  const lines = [];
  lines.push('| ' + rows[0].join(' | ') + ' |');
  lines.push('| ' + rows[0].map(() => '---').join(' | ') + ' |');
  for (let i = 1; i < rows.length; i++) {
    lines.push('| ' + rows[i].join(' | ') + ' |');
  }
  return lines.join('\n');
}

// ============== Main converter ==============

function htmlToMarkdown(html, title, subtitle, isLab) {
  const els = parseHtml(html);

  // --- Skip header block (title, author, TOC) ---
  const skipWords = ['อาจารย์สารายุทธ','สารายุทธ','ภาควิชาคอมพิวเตอร์',
    'ปีการศึกษา','สารบัญ','EN-001-002','━','──'];
  let startIdx = 0;
  for (let i = 0; i < Math.min(els.length, 25); i++) {
    const txt = els[i].text || '';
    if (skipWords.some(w => txt.includes(w)) || txt === title || txt === subtitle ||
        /^โมดูลที่\s*\d/.test(txt) || /^ใบงานที่\s*\d/.test(txt) ||
        /^Variable|^Flow Control|^Functions|^Top-Down|^Work with|^IoT|^Class and/.test(txt)) {
      startIdx = i + 1;
    }
  }

  // --- Build markdown ---
  const md = [];
  let inCode = false;   // inside ```python block
  let inOutput = false;  // inside ``` output block
  let sectionMode = 'normal'; // 'normal' | 'output' | 'code'

  function closeBlock() {
    if (inCode || inOutput) { md.push('```'); md.push(''); inCode = false; inOutput = false; }
  }

  for (let i = startIdx; i < els.length; i++) {
    const el = els[i];

    // TABLE
    if (el.type === 'table') {
      closeBlock();
      md.push('');
      md.push(tableToMd(el.html));
      md.push('');
      continue;
    }

    // HEADING  (DOCX h1 → ##, h2 → ###, h3 → ####)
    if (el.type === 'heading') {
      closeBlock();
      const prefix = el.level <= 1 ? '##' : el.level === 2 ? '###' : '####';
      md.push('');
      md.push(`${prefix} ${el.text}`);
      md.push('');

      // Track section context for output vs code detection
      const t = el.text;
      if (/ผลลัพธ์|ตัวอย่าง.*ผล|Output|Result/i.test(t) && !/โค้ด|code/i.test(t)) {
        sectionMode = 'output';
      } else if (/โค้ด|code|ตัวอย่าง.*โปรแกรม/i.test(t)) {
        sectionMode = 'code';
      } else {
        sectionMode = 'normal';
      }
      continue;
    }

    // LIST
    if (el.type === 'list') {
      closeBlock();
      md.push('');
      el.items.forEach((item, idx) => {
        md.push(el.ordered ? `${idx+1}. ${item}` : `- ${item}`);
      });
      md.push('');
      continue;
    }

    // PARAGRAPH
    if (el.type === 'p') {
      const text = el.text;
      const trimmed = text.trim();
      if (!trimmed) { continue; }

      // In an "output" section → render as plain preformatted block
      if (sectionMode === 'output') {
        if (!inOutput) { md.push('```'); inOutput = true; }
        md.push(text.trimEnd());
        continue;
      }

      // In a "code" section → force code block
      if (sectionMode === 'code') {
        if (!inCode) { md.push('```python'); inCode = true; }
        md.push(text.trimEnd());
        continue;
      }

      // Normal section → use heuristic detection
      if (isPythonCode(text)) {
        if (inOutput) { closeBlock(); }
        if (!inCode) { md.push('```python'); inCode = true; }
        md.push(text.trimEnd());
      } else {
        closeBlock();
        md.push(trimmed);
      }
    }
  }
  closeBlock();

  const body = cleanMd(md.join('\n'));
  const prefix = isLab ? 'ใบงาน' : 'บทที่';
  return `# ${prefix}: ${title}\n\n> **วิชา EN-001-002 การโปรแกรมคอมพิวเตอร์**  \n> ${AUTHOR}\n\n---\n\n${body}`;
}

// ===================== Files =====================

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
    if (idx === 0 && fs.existsSync(outPath)) {
      console.log(`  [skip] ${outPath} (already exists)`);
      continue;
    }
    try {
      const result = await mammoth.convertToHtml({ path: srcPath });
      const md = htmlToMarkdown(result.value, title, subtitle, false);
      fs.writeFileSync(outPath, md, 'utf8');
      console.log(`  [ok] ${outPath} (tables: ${(result.value.match(/<table/g)||[]).length})`);
    } catch (e) {
      console.error(`  [err] ${file}: ${e.message}`);
    }
  }

  console.log('\nGenerating lab markdown files...');
  for (let idx = 0; idx < labFiles.length; idx++) {
    const [file, title, subtitle] = labFiles[idx];
    const num = String(idx + 1).padStart(2, '0');
    const srcPath = path.join(STUDY_DIR, file + '.docx');
    const outPath = path.join(LABS_DIR, `lab-${num}.md`);
    try {
      const result = await mammoth.convertToHtml({ path: srcPath });
      const md = htmlToMarkdown(result.value, title, subtitle, true);
      fs.writeFileSync(outPath, md, 'utf8');
      console.log(`  [ok] ${outPath} (tables: ${(result.value.match(/<table/g)||[]).length})`);
    } catch (e) {
      console.error(`  [err] ${file}: ${e.message}`);
    }
  }

  console.log('\nDone!');
})();
