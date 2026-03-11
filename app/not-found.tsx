// app/not-found.tsx
import Link from "next/link";
import { Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-navy-50">
      <div className="max-w-lg w-full text-center">
        {/* Big 404 */}
        <div className="relative mb-8">
          <p className="text-[120px] sm:text-[160px] font-bold text-navy-100 leading-none select-none"
            style={{ fontFamily: "var(--font-display)" }}>
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-saffron-500 rounded-full flex items-center justify-center shadow-xl">
              <Search size={36} className="text-white" />
            </div>
          </div>
        </div>

        <h1 className="section-title mb-3">Page Not Found</h1>
        <p className="text-slate-500 mb-8 leading-relaxed">
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            <Home size={18} /> Go to Homepage
          </Link>
          <Link href="/contact" className="btn-outline">
            <ArrowLeft size={18} /> Contact Us
          </Link>
        </div>

        {/* Quick links */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-400 mb-4 uppercase tracking-wider font-semibold">
            You might be looking for
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { label: "Admissions", href: "/admissions" },
              { label: "Results", href: "/results" },
              { label: "Notices", href: "/notices" },
              { label: "Gallery", href: "/gallery" },
              { label: "Contact", href: "/contact" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-4 py-2 bg-white border border-slate-200 text-navy-700 text-sm rounded-full hover:border-navy-400 hover:bg-navy-50 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
