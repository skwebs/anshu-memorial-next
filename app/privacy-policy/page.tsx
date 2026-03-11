// app/privacy-policy/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicy() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display font-bold text-4xl mb-3">Privacy Policy</h1>
          <p className="text-slate-300 text-sm">Last updated: January 2025</p>
        </div>
      </section>

      <section className="py-14 px-4 bg-white">
        <div className="max-w-3xl mx-auto prose prose-slate max-w-none">
          <div className="space-y-8 text-slate-700 leading-relaxed">
            {[
              {
                title: "1. Information We Collect",
                content: "We collect personal information that you voluntarily provide when submitting admission enquiries, contact forms, or creating student/parent accounts. This includes names, contact numbers, email addresses, and educational details of students.",
              },
              {
                title: "2. How We Use Your Information",
                content: "Information collected is used solely for school administration purposes: processing admission enquiries, communicating results and fee status to parents and students, sending important school notices, and responding to your queries.",
              },
              {
                title: "3. Data Storage & Security",
                content: "All personal data is stored securely on encrypted servers. We implement appropriate technical measures to protect your data against unauthorized access, alteration, or disclosure. We do not store payment card information.",
              },
              {
                title: "4. Sharing of Information",
                content: "We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties. Information may be shared with school staff only as required for educational and administrative purposes.",
              },
              {
                title: "5. Cookies",
                content: "Our website may use cookies to enhance user experience. These cookies are used only for session management and do not store sensitive personal information. You may disable cookies in your browser settings.",
              },
              {
                title: "6. Children's Privacy",
                content: "Our school serves children under 18. We collect children's information only with parental/guardian consent through the admission process. Parents may request access to or deletion of their child's data at any time.",
              },
              {
                title: "7. Your Rights",
                content: "You have the right to request access to your personal data, request correction of inaccurate data, or request deletion of your data. Please contact us at info@anshumemorial.in for such requests.",
              },
              {
                title: "8. Contact Us",
                content: "For questions about this privacy policy, please contact: Anshu Memorial Academy, Bhatha Chowk, Bhatha Dasi, Rajapakar, Vaishali, Bihar - 844124. Email: info@anshumemorial.in | Phone: +91 91282 89100",
              },
            ].map((section) => (
              <div key={section.title}>
                <h2 className="font-display font-bold text-xl text-navy-900 mb-3">{section.title}</h2>
                <p>{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
