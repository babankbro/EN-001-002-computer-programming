import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Presentation,
  BookOpen,
  ClipboardCheck,
  Download,
} from "lucide-react";
import { modules, getModuleById } from "@/lib/modules-data";
import { getLabContent } from "@/lib/content";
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
    title: `Lab ${mod.id}: ${mod.titleTh} | Computer Programming`,
    description: `ใบงานที่ ${mod.id} - ${mod.titleTh}`,
  };
}

export default async function LabPage({ params }: PageProps) {
  const mod = getModuleById(params.id);
  if (!mod) notFound();

  const { markdown } = await getLabContent(params.id, mod.labFile);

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
        <span className="text-gray-900 dark:text-white font-medium">Lab {mod.id}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-medium mb-3">
          ใบงาน (Lab)
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1">
          Lab {mod.id}: {mod.titleTh}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">{mod.titleEn}</p>
      </div>

      {/* Resource buttons */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href={`/module/${mod.id}`}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors"
        >
          <BookOpen className="w-4 h-4" /> เนื้อหาบท {mod.id}
        </Link>
        <a
          href={`/api/content/slide_pdf/${encodeURIComponent(mod.slideFile)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
        >
          <Presentation className="w-4 h-4" /> Slide
        </a>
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
            href={`/lab/${prevModule.id}`}
            className="flex-1 group flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-green-300 dark:hover:border-green-700 hover:shadow-md transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400 group-hover:text-green-500 transition-colors flex-shrink-0" />
            <div className="text-right flex-1">
              <p className="text-xs text-gray-400 dark:text-gray-500">ก่อนหน้า</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                Lab {prevModule.id}: {prevModule.titleTh}
              </p>
            </div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
        {nextModule ? (
          <Link
            href={`/lab/${nextModule.id}`}
            className="flex-1 group flex items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-green-300 dark:hover:border-green-700 hover:shadow-md transition-all"
          >
            <div className="flex-1">
              <p className="text-xs text-gray-400 dark:text-gray-500">ถัดไป</p>
              <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                Lab {nextModule.id}: {nextModule.titleTh}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-500 transition-colors flex-shrink-0" />
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </div>
  );
}
