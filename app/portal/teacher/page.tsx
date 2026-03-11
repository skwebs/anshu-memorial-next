// app/portal/teacher/page.tsx
import Link from "next/link";
import type { Metadata } from "next";
import { Lock, ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "Teacher Panel" };

export default function TeacherPanel() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 bg-navy-50">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 bg-navy-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock size={32} className="text-white" />
        </div>
        <h1 className="section-title mb-3">Teacher Panel</h1>
        <p className="text-slate-500 mb-8">
          The teacher management portal is accessed through the Admin Panel.
          Please log in with your teacher credentials.
        </p>
        <Link href="/portal/admin" className="btn-primary inline-flex">
          Go to Admin Panel <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
