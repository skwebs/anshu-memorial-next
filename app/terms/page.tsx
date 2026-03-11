// app/terms/page.tsx
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display font-bold text-4xl mb-3">Terms & Conditions</h1>
          <p className="text-slate-300 text-sm">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-14 px-4 bg-white">
        <div className="max-w-3xl mx-auto space-y-8 text-slate-700 leading-relaxed">
          {[
            { title: "1. Acceptance of Terms", content: "By accessing and using the Anshu Memorial Academy website (anshumemorial.in), you accept and agree to be bound by the terms and provisions of this agreement." },
            { title: "2. Admission Terms", content: "Admission to Anshu Memorial Academy is subject to availability of seats, eligibility criteria, and submission of required documents. The school reserves the right to admit or decline any application. Admission is confirmed only upon payment of admission fees and submission of all documents." },
            { title: "3. Fee Policy", content: "Monthly fees are due by the 10th of each month. Late payment attracts a fine as per school rules. Fee once paid is non-refundable except in exceptional circumstances at the sole discretion of school management. Fee structure may be revised annually." },
            { title: "4. Code of Conduct", content: "All students are expected to maintain discipline, respect for teachers and fellow students, and adhere to the school uniform policy. The school reserves the right to take disciplinary action including suspension or expulsion for serious misconduct." },
            { title: "5. Website Use", content: "The content on this website is for general information purposes. The school reserves the right to modify, suspend, or discontinue the website or any service without notice. Information such as time tables and fee structures is indicative and may change." },
            { title: "6. Intellectual Property", content: "All content on this website including text, graphics, logos, and images is the property of Anshu Memorial Academy / AnitaBindeshwar Foundation and is protected by applicable intellectual property laws." },
            { title: "7. Limitation of Liability", content: "Anshu Memorial Academy shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use this website or its services." },
            { title: "8. Governing Law", content: "These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Vaishali, Bihar, India." },
          ].map((s) => (
            <div key={s.title}>
              <h2 className="font-display font-bold text-xl text-navy-900 mb-2">{s.title}</h2>
              <p>{s.content}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
