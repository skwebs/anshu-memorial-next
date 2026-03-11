// app/timetable/page.tsx
import type { Metadata } from "next";
import { Clock, Calendar, Bell } from "lucide-react";

export const metadata: Metadata = { title: "School Time Table" };

const dailySchedule = [
  { time: "7:30 AM",  activity: "School Opens / Assembly",         type: "assembly" },
  { time: "8:00 AM",  activity: "Period 1",                        type: "class"    },
  { time: "8:40 AM",  activity: "Period 2",                        type: "class"    },
  { time: "9:20 AM",  activity: "Period 3",                        type: "class"    },
  { time: "10:00 AM", activity: "Short Break (Snack Time)",        type: "break"    },
  { time: "10:15 AM", activity: "Period 4",                        type: "class"    },
  { time: "10:55 AM", activity: "Period 5",                        type: "class"    },
  { time: "11:35 AM", activity: "Lunch Break",                     type: "break"    },
  { time: "12:05 PM", activity: "Period 6 / Activity / PT",        type: "class"    },
  { time: "12:45 PM", activity: "Period 7",                        type: "class"    },
  { time: "1:25 PM",  activity: "School Closes",                   type: "end"      },
];

const weeklySubjects: Record<string, string[][]> = {
  "Class I–II": [
    ["English", "Hindi",  "Maths",    "EVS",     "Art"],
    ["Hindi",   "Maths",  "English",  "GK",      "Music"],
    ["Maths",   "EVS",    "Hindi",    "English",  "PT"],
    ["English", "Art",    "Maths",    "Hindi",    "Computer"],
    ["EVS",     "English","Hindi",    "Maths",    "Yoga"],
    ["Revision","Maths",  "English",  "Art",      "Assembly"],
  ],
  "Class III–V": [
    ["English", "Hindi",  "Maths",    "Science",  "SST"],
    ["Hindi",   "Maths",  "English",  "GK",       "Computer"],
    ["Maths",   "Science","Hindi",    "English",  "PT"],
    ["English", "SST",    "Maths",    "Hindi",    "Art"],
    ["Science", "English","Hindi",    "Maths",    "Yoga"],
    ["Revision","Maths",  "English",  "Science",  "Assembly"],
  ],
  "Class VI–VIII": [
    ["English", "Hindi",   "Maths",   "Science",  "Social"],
    ["Hindi",   "Maths",   "English", "Sanskrit", "Computer"],
    ["Maths",   "Science", "Hindi",   "English",  "PT"],
    ["English", "Social",  "Maths",   "Hindi",    "Art"],
    ["Science", "English", "Social",  "Maths",    "Yoga"],
    ["Revision","Maths",   "English", "Science",  "Assembly"],
  ],
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const typeStyles: Record<string, string> = {
  assembly: "bg-saffron-100 text-saffron-800 border-saffron-200",
  class:    "bg-navy-50 text-navy-800 border-navy-200",
  break:    "bg-green-50 text-green-700 border-green-200",
  end:      "bg-slate-100 text-slate-600 border-slate-200",
};

export default function TimetablePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="section-subtitle text-saffron-400 mb-2">School Hours</p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Time Table</h1>
          <p className="text-slate-300">Daily schedule and weekly subject distribution for all classes.</p>
        </div>
      </section>

      {/* Quick info */}
      <section className="bg-saffron-500 py-4 px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-6 text-navy-900">
          {[
            { icon: Clock,    label: "School Timing", value: "7:30 AM – 1:30 PM" },
            { icon: Calendar, label: "Working Days",  value: "Monday – Saturday" },
            { icon: Bell,     label: "Periods/Day",   value: "7 Periods × 40 min" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-2 font-semibold text-sm">
              <Icon size={16} />
              <span className="opacity-70">{label}:</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Daily schedule */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-subtitle mb-2">Every Day</p>
            <h2 className="section-title">Daily Schedule</h2>
          </div>
          <div className="space-y-2">
            {dailySchedule.map((row, i) => (
              <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border ${typeStyles[row.type]}`}>
                <div className="w-20 text-right flex-shrink-0">
                  <span className="font-mono font-bold text-sm">{row.time}</span>
                </div>
                <div className="w-px h-6 bg-current opacity-20 flex-shrink-0" />
                <p className="font-semibold text-sm">{row.activity}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly subject grid */}
      <section className="py-12 px-4 bg-navy-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-subtitle mb-2">Subject Distribution</p>
            <h2 className="section-title">Weekly Timetable</h2>
          </div>
          <div className="space-y-8">
            {Object.entries(weeklySubjects).map(([group, schedule]) => (
              <div key={group}>
                <h3 className="font-display font-bold text-xl text-navy-900 mb-3">{group}</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm bg-white rounded-2xl overflow-hidden shadow-sm">
                    <thead>
                      <tr className="bg-navy-900 text-white">
                        <th className="px-4 py-3 text-left font-semibold">Day</th>
                        {["P1","P2","P3","P4","P5","P6","P7"].map((p) => (
                          <th key={p} className="px-3 py-3 text-center font-semibold w-20">{p}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {schedule.map((row, i) => (
                        <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-navy-50"}>
                          <td className="px-4 py-3 font-bold text-navy-800">{days[i]}</td>
                          {row.map((sub, j) => (
                            <td key={j} className="px-2 py-3 text-center">
                              <span className="inline-block text-xs px-2 py-1 rounded-lg bg-navy-100 text-navy-700 font-medium whitespace-nowrap">
                                {sub}
                              </span>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-400 text-xs mt-6">
            * Timetable is indicative and may vary. Confirm with the school office for current session.
          </p>
        </div>
      </section>
    </>
  );
}
