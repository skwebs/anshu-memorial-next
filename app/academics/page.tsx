// app/academics/page.tsx
import type { Metadata } from "next";
import { BookOpen, CheckCircle, Clock, Star } from "lucide-react";

export const metadata: Metadata = { title: "Academics & Syllabus" };

const curriculum = [
  {
    level: "Pre-Primary",
    classes: ["Play Group", "Nursery", "KG"],
    color: "bg-orange-500",
    subjects: ["English", "Hindi", "Maths", "EVS", "Art & Craft", "Music & Dance", "Physical Education"],
    focus: "Play-based learning, motor skills, social development, and language readiness.",
  },
  {
    level: "Primary",
    classes: ["Class I", "Class II", "Class III", "Class IV", "Class V"],
    color: "bg-navy-700",
    subjects: ["English", "Hindi", "Mathematics", "Environmental Science", "General Knowledge", "Computer", "Art & Craft", "Physical Education"],
    focus: "Building foundational literacy, numeracy, and scientific curiosity through CBSE pattern.",
  },
  {
    level: "Upper Primary",
    classes: ["Class VI", "Class VII", "Class VIII"],
    color: "bg-navy-900",
    subjects: ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Sanskrit / Computer", "Physical Education", "Art"],
    focus: "Developing analytical thinking, subject depth, and preparation for secondary education.",
  },
];

const activities = [
  { icon: "🎨", title: "Art & Craft", desc: "Creative expression through painting, drawing, and handcraft" },
  { icon: "🏃", title: "Sports & PT", desc: "Outdoor games, athletics, and physical fitness programs" },
  { icon: "🎵", title: "Music & Dance", desc: "Classical and folk arts to nurture cultural heritage" },
  { icon: "🔬", title: "Science Activities", desc: "Hands-on experiments and science fair participation" },
  { icon: "📚", title: "Library", desc: "Reading programs and book clubs to foster a love of learning" },
  { icon: "🖥️", title: "Computer Lab", desc: "Basic digital literacy and typing skills for all classes" },
  { icon: "🗣️", title: "Elocution", desc: "Public speaking, debates, and confidence building" },
  { icon: "🤸", title: "Yoga", desc: "Daily yoga and mindfulness for physical and mental wellness" },
];

export default function AcademicsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-subtitle text-saffron-400 mb-2">Curriculum</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Academics & Syllabus</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Our CBSE-pattern curriculum is designed to develop well-rounded individuals — academically
            excellent, creatively expressive, and socially responsible.
          </p>
        </div>
      </section>

      {/* Curriculum levels */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-2">Curriculum Overview</p>
            <h2 className="section-title">Class-wise Subjects</h2>
          </div>
          <div className="space-y-8">
            {curriculum.map((level) => (
              <div key={level.level} className="bg-navy-50 rounded-2xl overflow-hidden border border-navy-100">
                <div className={`${level.color} text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2`}>
                  <div>
                    <h3 className="font-display font-bold text-xl">{level.level}</h3>
                    <p className="text-white/80 text-sm">{level.classes.join(" · ")}</p>
                  </div>
                  <span className="badge bg-white/20 text-white text-xs self-start sm:self-auto">
                    {level.subjects.length} Subjects
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 text-sm mb-4 italic">{level.focus}</p>
                  <div className="flex flex-wrap gap-2">
                    {level.subjects.map((sub) => (
                      <span key={sub} className="inline-flex items-center gap-1.5 bg-white border border-navy-200 text-navy-800 text-sm px-3 py-1.5 rounded-full">
                        <CheckCircle size={12} className="text-saffron-500" /> {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching methodology */}
      <section className="py-16 px-4 bg-navy-50">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="section-subtitle mb-2">Our Approach</p>
            <h2 className="section-title mb-6">Teaching Methodology</h2>
            {[
              { icon: BookOpen, title: "CBSE Pattern",      desc: "Aligned with NCERT guidelines for smooth transition to formal CBSE schooling." },
              { icon: Star,     title: "Activity-Based",    desc: "Learning through projects, experiments, and real-world application." },
              { icon: Clock,    title: "Regular Assessment", desc: "Unit tests, half-yearly and annual exams to track progress continuously." },
              { icon: CheckCircle, title: "Parent Connect", desc: "Regular PTMs and progress reports keep parents informed and involved." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4 mb-5 last:mb-0">
                <div className="w-10 h-10 bg-navy-800 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="font-bold text-navy-900">{title}</p>
                  <p className="text-slate-500 text-sm mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-navy-900 text-white rounded-2xl p-8">
            <h3 className="font-display font-bold text-xl mb-5 text-saffron-300">Exam Schedule</h3>
            {[
              { exam: "Unit Test 1",   months: "June – July",     marks: "25 marks" },
              { exam: "Unit Test 2",   months: "August",           marks: "25 marks" },
              { exam: "Half Yearly",   months: "September",        marks: "80 marks" },
              { exam: "Unit Test 3",   months: "November",         marks: "25 marks" },
              { exam: "Annual Exam",   months: "February – March", marks: "80 marks" },
            ].map((e) => (
              <div key={e.exam} className="flex items-center justify-between py-3 border-b border-white/10 last:border-0">
                <div>
                  <p className="font-semibold text-sm">{e.exam}</p>
                  <p className="text-slate-400 text-xs">{e.months}</p>
                </div>
                <span className="badge bg-saffron-500/20 text-saffron-300">{e.marks}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Co-curricular */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-subtitle mb-2">Beyond Textbooks</p>
            <h2 className="section-title">Co-Curricular Activities</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {activities.map((a) => (
              <div key={a.title} className="p-5 rounded-2xl border border-slate-100 hover:shadow-md hover:border-navy-200 transition-all text-center group">
                <div className="text-3xl mb-3">{a.icon}</div>
                <p className="font-bold text-navy-900 text-sm">{a.title}</p>
                <p className="text-slate-500 text-xs mt-1 leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
