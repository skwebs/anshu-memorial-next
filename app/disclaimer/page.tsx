// app/disclaimer/page.tsx
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display font-bold text-4xl mb-3">Disclaimer</h1>
          <p className="text-slate-300 text-sm">Please read this disclaimer carefully.</p>
        </div>
      </section>
      <section className="py-14 px-4 bg-white">
        <div className="max-w-3xl mx-auto space-y-8 text-slate-700 leading-relaxed">
          {[
            { title: "General Information", content: "The information provided on this website (anshumemorial.in) is for general informational purposes only. While we strive to keep the information accurate and up-to-date, Anshu Memorial Academy makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, or availability of the information." },
            { title: "Academic Information", content: "Results, time tables, syllabus, and fee information published on this website are indicative. The official and final information is communicated directly to students and parents through school notices and office communications. Always verify critical information with the school office." },
            { title: "External Links", content: "Our website may contain links to external websites. Anshu Memorial Academy has no control over the content of those sites and accepts no responsibility for them or for any loss or damage that may arise from your use of them." },
            { title: "No Professional Advice", content: "Nothing on this website constitutes legal, financial, or professional advice. For specific advice, please consult a qualified professional." },
            { title: "Changes", content: "Anshu Memorial Academy reserves the right to modify this disclaimer at any time. Changes will be effective immediately upon posting to the website." },
            { title: "Contact", content: "If you have any questions regarding this disclaimer, please contact us at info@anshumemorial.in or +91 91282 89100." },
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
