import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Presentation,
  FileEdit,
  ClipboardCheck,
  BookOpen,
  Download,
  PenSquare,
} from "lucide-react";
import { modules, getModuleById } from "@/lib/modules-data";
import { getModuleContent } from "@/lib/content";
import MarkdownContent from "@/components/MarkdownContent";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return modules.map((mod) => ({ id: mod.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const mod = getModuleById(params.id);
  if (!mod) return { title: "Not Found" };
  return {
    title: `${mod.id}. ${mod.titleTh} | Computer Programming`,
    description: mod.description,
  };
}

export default async function ModulePage({ params }: PageProps) {
  const mod = getModuleById(params.id);
  if (!mod) notFound();

  const { markdown } = await getModuleContent(params.id, mod.moduleFile);

  const currentIndex = modules.findIndex((m) => m.id === params.id);
  const prevModule = currentIndex > 0 ? modules[currentIndex - 1] : null;
  const nextModule = currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null;

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
        <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
          หน้าหลัก
        </Link>
        <span>/</span>
        <span className="text-gray-900 dark:text-white font-medium">บทที่ {mod.id}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 font-bold text-sm">
            {mod.id}
          </span>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {mod.titleTh}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{mod.titleEn}</p>
          </div>
        </div>
        <p className="text-gray-600 dark:text-gray-400 ml-[52px]">{mod.description}</p>
      </div>

      {/* Resource buttons */}
      <div className="flex flex-wrap gap-2 mb-8 ml-[52px]">
        <a
          href={`/api/content/slide_pdf/${encodeURIComponent(mod.slideFile)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
        >
          <Presentation className="w-4 h-4" /> Slide (PDF)
        </a>
        <Link
          href={`/lab/${mod.id}`}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800 hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
        >
          <FileEdit className="w-4 h-4" /> ใบงาน (Lab)
        </Link>
        <a
          href={`/api/content/SHEET/${mod.reviewSheet}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 hover:bg-orange-100 dark:hover:bg-orange-900/50 transition-colors"
        >
          <ClipboardCheck className="w-4 h-4" /> Review Sheet
        </a>
        <a
          href={`/api/content/lab_pdf/${encodeURIComponent(mod.labPdfFile)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg bg-green-600 dark:bg-green-700 text-white border border-green-700 dark:border-green-600 hover:bg-green-700 dark:hover:bg-green-600 transition-colors shadow-sm"
        >
          <Download className="w-4 h-4" /> ดาวน์โหลดใบงาน PDF
        </a>
        <Link
          href={`/exam/${mod.id}`}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-semibold rounded-lg bg-purple-600 dark:bg-purple-700 text-white border border-purple-700 dark:border-purple-600 hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors shadow-sm"
        >
          <PenSquare className="w-4 h-4" /> ทำแบบทดสอบ
        </Link>
      </div>

      {/* Divider */}
      <div className="h-px bg-gray-200 dark:bg-gray-800 mb-8" />

      {/* Content from Markdown */}
      <article className="prose-docx max-w-none">
        <MarkdownContent content={markdown} />
      </article>

      {/* Divider */}
      <div className="h-px bg-gray-200 dark:bg-gray-800 my-10" />

      {/* Prev / Next Navigation */}
      <div className="flex items-stretch gap-4">
        {prevModule ? (
          <Link
            href={`/module/${prevModule.id}`}
            className="flex-1 group flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors flex-shrink-0" />
            <div className="text-right flex-1">
              <p className="text-xs text-gray-400 dark:text-gray-500">ก่อนหน้า</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {prevModule.id}. {prevModule.titleTh}
              </p>
            </div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
        {nextModule ? (
          <Link
            href={`/module/${nextModule.id}`}
            className="flex-1 group flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition-all"
          >
            <div className="flex-1">
              <p className="text-xs text-gray-400 dark:text-gray-500">ถัดไป</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {nextModule.id}. {nextModule.titleTh}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors flex-shrink-0" />
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </div>
  );
}
