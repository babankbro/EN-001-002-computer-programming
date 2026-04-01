import mammoth from "mammoth";
import { readFile } from "fs/promises";
import path from "path";

const CONTENT_DIR = path.join(process.cwd(), "content");

// Mammoth options: map monospace/code styles to semantic elements
const mammothOptions = {
  styleMap: [
    // Map common code paragraph styles
    "p[style-name='Code'] => pre.code-paragraph:separator('\\n')",
    "p[style-name='Code Block'] => pre.code-paragraph:separator('\\n')",
    "p[style-name='HTML Code'] => pre.code-paragraph:separator('\\n')",
    "p[style-name='Plain Text'] => pre.code-paragraph:separator('\\n')",
    // Map character styles
    "r[style-name='Code'] => code",
    "r[style-name='Hyperlink'] => a",
  ],
};

// Output/result label patterns (Thai + English)
const OUTPUT_LABELS = [
  /^(?:output|ผลลัพธ์|ผลการรัน|result|ผลการทำงาน|ผลที่ได้|ตัวอย่างผลลัพธ์|ตัวอย่าง output|sample output)\s*[:：]/i,
  /^(?:output|ผลลัพธ์|ผลการรัน|result)\s*$/i,
];

// Code label patterns
const CODE_LABELS = [
  /^(?:code|โค้ด|ตัวอย่างโค้ด|ตัวอย่าง code|source code|โปรแกรม|ตัวอย่างโปรแกรม|example|ตัวอย่าง)\s*[:：]/i,
  /^(?:code|โค้ด|source code)\s*$/i,
];

/**
 * Detect if a line of text looks like Python code
 */
function looksLikeCode(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;

  const codePatterns = [
    /^(import |from .+ import )/,           // imports
    /^(def |class |if |elif |else:|for |while |try:|except |finally:|with |return |yield |raise |pass|break|continue)/,
    /^(print\(|input\(|len\(|range\(|int\(|str\(|float\(|list\(|dict\(|open\()/,
    /^[a-zA-Z_]\w*\s*[=+\-*/%]=?\s/,        // variable assignment
    /^[a-zA-Z_]\w*\s*\(.*\)\s*$/,            // function call
    /^[a-zA-Z_]\w*\.\w+/,                    // method call
    /^#\s/,                                   // comment
    /^>>>\s/,                                 // Python interactive
    /^\.\.\.\s/,                              // Python continuation
    /^@\w+/,                                  // decorator
    /^\s+(print|if|elif|else|for|while|return|def|class|try|except|break|continue|pass|raise|with|yield)/,  // indented code
    /^[a-zA-Z_]\w*\s*=\s*.+/,               // assignment
    /^\s*\]\s*$/, /^\s*\)\s*$/, /^\s*\}\s*$/, // closing brackets
    /^\s*\[/, /^\s*\{/,                       // opening brackets
  ];

  return codePatterns.some((p) => p.test(trimmed));
}

/**
 * Detect if text looks like output (not code)
 */
function looksLikeOutput(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  // Output is typically plain text that doesn't match code patterns
  // Usually starts without Python keywords, no assignments, no function defs
  // Often contains results like numbers, strings without quotes in code context
  return !looksLikeCode(trimmed) && !/^<[a-z]/.test(trimmed);
}

/**
 * Escape HTML entities inside code
 */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Post-process mammoth HTML to detect and format code blocks and output sections
 */
function postProcessHtml(html: string): string {
  // Split into paragraphs/blocks by HTML tags
  // We'll work line-by-line on the HTML
  let result = html;

  // Step 1: Handle <pre class="code-paragraph"> from mammoth style mapping
  // Wrap consecutive pre.code-paragraph in a single code-block div
  result = result.replace(
    /(<pre class="code-paragraph">[\s\S]*?<\/pre>\s*)+/g,
    (match) => {
      const lines = match
        .replace(/<pre class="code-paragraph">/g, "")
        .replace(/<\/pre>/g, "\n")
        .trim();
      return `<div class="code-block-wrapper"><div class="code-block-header"><span class="code-lang">Python</span></div><pre class="code-block"><code>${lines}</code></pre></div>`;
    }
  );

  // Step 2: Detect code/output in regular paragraphs
  // Parse the HTML into segments
  const segments = result.split(/(<\/?(?:p|h[1-6]|ul|ol|li|table|div|pre|blockquote)[^>]*>)/gi);

  let output: string[] = [];
  let codeBuffer: string[] = [];
  let outputBuffer: string[] = [];
  let inCodeBlock = false;
  let inOutputBlock = false;
  let nextIsCode = false;
  let nextIsOutput = false;

  function flushCodeBuffer() {
    if (codeBuffer.length > 0) {
      const codeText = codeBuffer.join("\n");
      output.push(
        `<div class="code-block-wrapper"><div class="code-block-header"><span class="code-lang">Python</span><span class="code-label">Code</span></div><pre class="code-block"><code>${codeText}</code></pre></div>`
      );
      codeBuffer = [];
    }
    inCodeBlock = false;
  }

  function flushOutputBuffer() {
    if (outputBuffer.length > 0) {
      const outputText = outputBuffer.join("\n");
      output.push(
        `<div class="output-block-wrapper"><div class="output-block-header"><span class="output-label">Output</span></div><pre class="output-block"><code>${outputText}</code></pre></div>`
      );
      outputBuffer = [];
    }
    inOutputBlock = false;
  }

  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];

    // Check if this is a paragraph opening tag
    if (/^<p[^>]*>/i.test(seg)) {
      // Get the content between this <p> and the next </p>
      let content = "";
      let j = i + 1;
      while (j < segments.length && !/^<\/p>/i.test(segments[j])) {
        content += segments[j];
        j++;
      }

      const plainText = content.replace(/<[^>]*>/g, "").trim();

      // Check for code/output labels
      const isCodeLabel = CODE_LABELS.some((p) => p.test(plainText));
      const isOutputLabel = OUTPUT_LABELS.some((p) => p.test(plainText));

      if (isCodeLabel) {
        flushCodeBuffer();
        flushOutputBuffer();
        // Output the label as a styled heading
        output.push(seg);
        for (let k = i + 1; k <= j && k < segments.length; k++) {
          output.push(segments[k]);
        }
        nextIsCode = true;
        nextIsOutput = false;
        i = j;
        continue;
      }

      if (isOutputLabel) {
        flushCodeBuffer();
        flushOutputBuffer();
        output.push(seg);
        for (let k = i + 1; k <= j && k < segments.length; k++) {
          output.push(segments[k]);
        }
        nextIsOutput = true;
        nextIsCode = false;
        i = j;
        continue;
      }

      // Check if content looks like code
      const textLines = plainText.split(/\n/);
      const codeLineCount = textLines.filter((l) => looksLikeCode(l)).length;
      const isLikelyCode =
        (textLines.length > 0 && codeLineCount / textLines.length > 0.4) ||
        nextIsCode;

      if (isLikelyCode && plainText.length > 0) {
        flushOutputBuffer();
        // Strip HTML tags for code display, keep text
        codeBuffer.push(escapeHtml(plainText));
        inCodeBlock = true;
        nextIsCode = false;
        i = j;
        continue;
      }

      // Check if we're expecting output
      if (nextIsOutput && plainText.length > 0) {
        flushCodeBuffer();
        outputBuffer.push(escapeHtml(plainText));
        inOutputBlock = true;
        nextIsOutput = false;
        i = j;
        continue;
      }

      // If we were in a code/output block and this doesn't match, flush
      if (inCodeBlock && !isLikelyCode) {
        flushCodeBuffer();
      }
      if (inOutputBlock) {
        flushOutputBuffer();
      }

      // Regular paragraph - output as-is
      output.push(seg);
      for (let k = i + 1; k <= j && k < segments.length; k++) {
        output.push(segments[k]);
      }
      i = j;
      continue;
    }

    // Non-paragraph content: flush buffers and pass through
    if (/^<\/(h[1-6]|ul|ol|table|div|blockquote)/i.test(seg) || /^<(h[1-6]|ul|ol|table|div|blockquote)/i.test(seg)) {
      flushCodeBuffer();
      flushOutputBuffer();
      nextIsCode = false;
      nextIsOutput = false;
    }

    output.push(seg);
  }

  flushCodeBuffer();
  flushOutputBuffer();

  result = output.join("");

  // Step 3: Enhance inline <code> tags that mammoth generated
  // If a paragraph is entirely wrapped in <code>, convert to code block
  result = result.replace(
    /<p>\s*<code>([\s\S]*?)<\/code>\s*<\/p>/g,
    (match, content) => {
      const text = content.replace(/<[^>]*>/g, "").trim();
      if (text.includes("\n") || looksLikeCode(text)) {
        return `<div class="code-block-wrapper"><pre class="code-block"><code>${content}</code></pre></div>`;
      }
      return match;
    }
  );

  return result;
}

export async function convertDocxToHtml(
  subdir: string,
  filename: string
): Promise<{ html: string; messages: string[] }> {
  try {
    const filePath = path.join(CONTENT_DIR, subdir, filename);
    const buffer = await readFile(filePath);
    const result = await mammoth.convertToHtml({ buffer }, mammothOptions);
    const processedHtml = postProcessHtml(result.value);
    return {
      html: processedHtml,
      messages: result.messages.map((m) => m.message),
    };
  } catch (error) {
    console.error(`Error converting ${filename}:`, error);
    return {
      html: `<p class="text-red-500">ไม่สามารถโหลดเนื้อหาได้: ${filename}</p>`,
      messages: [],
    };
  }
}

export async function getModuleContent(id: string, _moduleFile: string) {
  const num = id.padStart(2, "0");
  const mdPath = path.join(CONTENT_DIR, "modules", `module-${num}.md`);
  try {
    const markdown = await readFile(mdPath, "utf-8");
    return { markdown, messages: [] as string[] };
  } catch {
    return { markdown: `# ไม่พบเนื้อหาบทที่ ${id}`, messages: [] as string[] };
  }
}

export async function getLabContent(id: string, _labFile: string) {
  const num = id.padStart(2, "0");
  const mdPath = path.join(CONTENT_DIR, "labs", `lab-${num}.md`);
  try {
    const markdown = await readFile(mdPath, "utf-8");
    return { markdown, messages: [] as string[] };
  } catch {
    return { markdown: `# ไม่พบใบงานที่ ${id}`, messages: [] as string[] };
  }
}

export function getContentFilePath(subdir: string, filename: string): string {
  return path.join(CONTENT_DIR, subdir, filename);
}
