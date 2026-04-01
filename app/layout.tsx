import type { Metadata } from "next";
import { Prompt, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const promptFont = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-code",
});

export const metadata: Metadata = {
  title: "การโปรแกรมคอมพิวเตอร์ | Computer Programming",
  description:
    "สื่อการสอนรายวิชาการโปรแกรมคอมพิวเตอร์ รวบรวมเนื้อหาทั้ง 8 บทเรียน พร้อมใบงาน, Review Sheet, Slide และเอกสารประกอบ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className={`${promptFont.variable} ${sourceCodePro.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var saved = localStorage.getItem('theme');
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (saved === 'dark' || (!saved && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className="font-prompt bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-200 antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
