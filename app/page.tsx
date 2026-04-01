import Link from "next/link";
import {
  BookOpen,
  Presentation,
  FileEdit,
  ClipboardCheck,
  ArrowRight,
  GraduationCap,
  Code2,
  Layers,
  Download,
  PenSquare,
} from "lucide-react";
import { modules } from "@/lib/modules-data";

const colorMap: Record<string, { bg: string; text: string; border: string; accent: string }> = {
  blue: { bg: "bg-blue-50 dark:bg-blue-900/20", text: "text-blue-700 dark:text-blue-300", border: "border-blue-200 dark:border-blue-800", accent: "from-blue-500 to-cyan-500" },
  green: { bg: "bg-green-50 dark:bg-green-900/20", text: "text-green-700 dark:text-green-300", border: "border-green-200 dark:border-green-800", accent: "from-green-500 to-emerald-500" },
  yellow: { bg: "bg-yellow-50 dark:bg-yellow-900/20", text: "text-yellow-700 dark:text-yellow-300", border: "border-yellow-200 dark:border-yellow-800", accent: "from-yellow-500 to-orange-500" },
  red: { bg: "bg-red-50 dark:bg-red-900/20", text: "text-red-700 dark:text-red-300", border: "border-red-200 dark:border-red-800", accent: "from-red-500 to-pink-500" },
  purple: { bg: "bg-purple-50 dark:bg-purple-900/20", text: "text-purple-700 dark:text-purple-300", border: "border-purple-200 dark:border-purple-800", accent: "from-purple-500 to-violet-500" },
  teal: { bg: "bg-teal-50 dark:bg-teal-900/20", text: "text-teal-700 dark:text-teal-300", border: "border-teal-200 dark:border-teal-800", accent: "from-teal-500 to-cyan-500" },
  indigo: { bg: "bg-indigo-50 dark:bg-indigo-900/20", text: "text-indigo-700 dark:text-indigo-300", border: "border-indigo-200 dark:border-indigo-800", accent: "from-indigo-500 to-blue-500" },
  rose: { bg: "bg-rose-50 dark:bg-rose-900/20", text: "text-rose-700 dark:text-rose-300", border: "border-rose-200 dark:border-rose-800", accent: "from-rose-500 to-pink-500" },
};

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {/* Hero */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium mb-4">
          <GraduationCap className="w-3.5 h-3.5" />
          สื่อการสอนออนไลน์
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          EN-001-002 Computer Progamming 
        </h1>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          การโปรแกรมคอมพิวเตอร์
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-2">
         จัดทำโดย
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          ผศ.ดร. สรายุทธ กรวิรัตน์
        </h2>
        <p className="text-lg text-gray-500 dark:text-gray-400 mb-2">
          Computer Programming
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
          รวบรวมเนื้อหาทั้ง 8 บทเรียน สำหรับการเรียนรู้ภาษา Python ตั้งแต่พื้นฐานจนถึง OOP
          พร้อมสไลด์ ใบงาน แบบทบทวน และเอกสารประกอบการสอน
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-12">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">8 บทเรียน</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Modules</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <FileEdit className="w-5 h-5 text-green-600 dark:text-green-400" />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">8 ใบงาน</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Labs</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <Presentation className="w-5 h-5 text-orange-600 dark:text-orange-400" />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">8 สไลด์</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Slides</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <ClipboardCheck className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">8 แบบทบทวน</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Review Sheets</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
          <PenSquare className="w-5 h-5 text-rose-600 dark:text-rose-400" />
          <div>
            <p className="text-sm font-semibold text-gray-900 dark:text-white">8 แบบทดสอบ</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Exams</p>
          </div>
        </div>
      </div>

      {/* Module List */}
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
        <Layers className="w-5 h-5" />
        บทเรียนทั้งหมด
      </h2>

      <div className="space-y-3">
        {modules.map((mod) => {
          const colors = colorMap[mod.color] || colorMap.blue;
          return (
            <div
              key={mod.id}
              className={`group flex items-start gap-4 p-4 rounded-xl border ${colors.border} hover:shadow-md transition-all bg-white dark:bg-gray-900`}
            >
              {/* Number badge */}
              <Link href={`/module/${mod.id}`} className={`flex-shrink-0 w-10 h-10 rounded-xl ${colors.bg} ${colors.text} flex items-center justify-center font-bold text-sm hover:opacity-80 transition-opacity`}>
                {mod.id}
              </Link>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <Link href={`/module/${mod.id}`} className="block">
                  <h3 className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {mod.titleTh}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{mod.titleEn}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{mod.description}</p>
                </Link>

                {/* Resource links */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <a
                    href={`/api/content/slide_pdf/${encodeURIComponent(mod.slideFile)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                  >
                    <Presentation className="w-3 h-3" /> Slide
                  </a>
                  <Link
                    href={`/lab/${mod.id}`}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
                  >
                    <FileEdit className="w-3 h-3" /> Lab
                  </Link>
                  <a
                    href={`/api/content/lab_pdf/${encodeURIComponent(mod.labPdfFile)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md bg-green-600 dark:bg-green-700 text-white hover:bg-green-700 dark:hover:bg-green-600 transition-colors"
                  >
                    <Download className="w-3 h-3" /> PDF
                  </a>
                  <a
                    href={`/api/content/SHEET/${mod.reviewSheet}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded-md bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors"
                  >
                    <ClipboardCheck className="w-3 h-3" /> Review
                  </a>
                  <Link
                    href={`/exam/${mod.id}`}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md bg-purple-600 dark:bg-purple-700 text-white hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors"
                  >
                    <PenSquare className="w-3 h-3" /> Exam
                  </Link>
                </div>
              </div>

              {/* Arrow */}
              <Link href={`/module/${mod.id}`} className="flex-shrink-0 mt-1">
                <ArrowRight className="w-5 h-5 text-gray-300 dark:text-gray-600 hover:text-blue-500 dark:hover:text-blue-400 transition-colors" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Textbook CTA */}
      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1">เอกสารประกอบการสอน</h3>
            <p className="text-blue-100 text-sm mb-3">
              เอกสารประกอบการเรียน ครอบคลุมเนื้อหาทั้ง 8 บทเรียน
            </p>
            <a
              href="/api/content/book1.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-blue-700 font-semibold text-sm rounded-lg hover:bg-blue-50 transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              ดาวน์โหลด PDF
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
