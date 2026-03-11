// prisma/seed.ts
import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";
import type { Role, NoticeCategory } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
  ssl: { rejectUnauthorized: false },
});
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database…");

  // ── Admin user ────────────────────────────────────────────────────────────
  const adminHash = await bcrypt.hash("Admin@AMA2024", 10);
  await prisma.user.upsert({
    where:  { email: "admin@anshumemorial.in" },
    update: {},
    create: { name: "Admin", email: "admin@anshumemorial.in", password: adminHash, role: "ADMIN" as Role },
  });
  console.log("✔ Admin user");

  // ── Classes ───────────────────────────────────────────────────────────────
  const classNames = ["Play", "Nursery", "KG", "1", "2", "3", "4", "5", "6", "7", "8"];
  const classMap: Record<string, string> = {};
  for (const name of classNames) {
    const cls = await prisma.class.upsert({ where: { name }, update: {}, create: { name } });
    classMap[name] = cls.id;
  }
  console.log("✔ Classes");

  // ── Subjects (for classes 1–8) ────────────────────────────────────────────
  const subjectsByClass: Record<string, string[]> = {
    "1": ["English", "Hindi", "Mathematics", "EVS", "General Knowledge"],
    "2": ["English", "Hindi", "Mathematics", "EVS", "General Knowledge"],
    "3": ["English", "Hindi", "Mathematics", "EVS", "General Knowledge"],
    "4": ["English", "Hindi", "Mathematics", "Science", "Social Studies"],
    "5": ["English", "Hindi", "Mathematics", "Science", "Social Studies"],
    "6": ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Sanskrit"],
    "7": ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Sanskrit"],
    "8": ["English", "Hindi", "Mathematics", "Science", "Social Studies", "Sanskrit"],
  };

  for (const [clsName, subjects] of Object.entries(subjectsByClass)) {
    const clsId = classMap[clsName];
    if (!clsId) continue;
    for (const subName of subjects) {
      const subjectId = `${clsId}-${subName.replace(/\s+/g, "_")}`;
      await prisma.subject.upsert({
        where:  { id: subjectId },
        update: {},
        create: { id: subjectId, name: subName, code: subName.substring(0, 3).toUpperCase(), classId: clsId },
      });
    }
  }
  console.log("✔ Subjects");

  // ── Teachers ──────────────────────────────────────────────────────────────
  const teachers = [
    { id: "teacher-manish",  name: "Manish Kr. Sharma", designation: "Director / Principal", subject: "Mathematics",    qualification: "M.Sc., B.Ed.", experience: 15 },
    { id: "teacher-priya",   name: "Priya Singh",        designation: "Senior Teacher",        subject: "English",        qualification: "M.A., B.Ed.",  experience: 10 },
    { id: "teacher-anjali",  name: "Anjali Kumari",      designation: "Teacher",               subject: "Hindi",          qualification: "B.A., B.Ed.",  experience: 7  },
    { id: "teacher-ravi",    name: "Ravi Shankar",       designation: "Teacher",               subject: "Science",        qualification: "B.Sc., B.Ed.", experience: 8  },
    { id: "teacher-sunita",  name: "Sunita Devi",        designation: "Teacher",               subject: "Social Studies", qualification: "M.A., B.Ed.",  experience: 6  },
    { id: "teacher-amit",    name: "Amit Verma",         designation: "Computer Teacher",      subject: "Computer",       qualification: "BCA, M.Ed.",   experience: 5  },
  ];
  for (const t of teachers) {
    await prisma.teacher.upsert({ where: { id: t.id }, update: {}, create: t });
  }
  console.log("✔ Teachers");

  // ── Notices (only if none exist — avoids duplicates on re-seed) ───────────
  const noticeCount = await prisma.notice.count();
  if (noticeCount === 0) {
    const notices: { title: string; content: string; category: NoticeCategory; isPublished: boolean; isPinned: boolean }[] = [
      { title: "Admission Open for Session 2025-26",  content: "Admissions are now open for the session 2025-26 for classes Play to 8th. Contact the school office for details.", category: "ADMISSION", isPublished: true, isPinned: true  },
      { title: "Half-Yearly Exam Schedule",           content: "Half-yearly examinations will begin from 10th September 2024. Time table is available at the school office.",     category: "EXAM",      isPublished: true, isPinned: true  },
      { title: "Fee Submission Last Date",            content: "Monthly fee for October 2024 should be submitted by 10th October 2024.",                                         category: "FEE",       isPublished: true, isPinned: false },
      { title: "Diwali Holiday Notice",               content: "School will remain closed from 28th October to 2nd November on account of Diwali festival.",                    category: "HOLIDAY",   isPublished: true, isPinned: false },
      { title: "Annual Sports Day",                   content: "Annual Sports Day will be held on 15th January 2025. All students must participate.",                            category: "EVENT",     isPublished: true, isPinned: false },
    ];
    for (const n of notices) {
      await prisma.notice.create({ data: { ...n, publishedAt: new Date() } });
    }
    console.log("✔ Notices created");
  } else {
    console.log("↩ Notices already exist — skipped");
  }

  // ── Events (only if none exist) ───────────────────────────────────────────
  const eventCount = await prisma.event.count();
  if (eventCount === 0) {
    const events = [
      { title: "Annual Sports Day",  description: "Inter-house sports competition for all students",      date: new Date("2025-01-15"), location: "School Ground",     isPublished: true },
      { title: "Science Exhibition", description: "Annual science exhibition showcasing student projects", date: new Date("2025-02-20"), location: "School Hall",       isPublished: true },
      { title: "Annual Function",    description: "Annual day celebration with cultural performances",    date: new Date("2025-03-10"), location: "School Auditorium", isPublished: true },
      { title: "Independence Day",   description: "Flag hoisting and cultural programs",                  date: new Date("2025-08-15"), location: "School Campus",     isPublished: true },
    ];
    for (const e of events) {
      await prisma.event.create({ data: e });
    }
    console.log("✔ Events created");
  } else {
    console.log("↩ Events already exist — skipped");
  }

  console.log("\n✅ Seeding complete!");
  console.log("   Default admin: admin@anshumemorial.in / Admin@AMA2024");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
