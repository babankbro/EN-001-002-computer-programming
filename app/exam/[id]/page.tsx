import { notFound } from "next/navigation";
import { modules, getModuleById } from "@/lib/modules-data";
import { getExamByModuleId } from "@/lib/exam-data";
import ExamClient from "@/components/ExamClient";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return modules.map((mod) => ({ id: mod.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const mod = getModuleById(params.id);
  if (!mod) return {};
  return {
    title: `แบบทดสอบ ${mod.id}: ${mod.titleTh} | Computer Programming`,
    description: `แบบทดสอบประจำโมดูลที่ ${mod.id} - ${mod.titleTh}`,
  };
}

export default function ExamPage({ params }: PageProps) {
  const mod = getModuleById(params.id);
  if (!mod) notFound();

  const exam = getExamByModuleId(params.id);
  if (!exam) notFound();

  return (
    <ExamClient
      exam={exam}
      moduleTitleTh={mod.titleTh}
      moduleTitleEn={mod.titleEn}
      moduleColor={mod.color}
    />
  );
}
