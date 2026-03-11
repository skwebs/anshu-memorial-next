"use client";
// app/portal/student/page.tsx
import { useState } from "react";
import { LogIn, BookOpen, IndianRupee, Bell, User, Loader2, AlertCircle, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface FeeRecord    { id: string; amount: number; month: string; dueDate: string; paidDate?: string | null; status: string; }
interface ResultRecord { id: string; marksObt: number; maxMarks: number; examType: string; grade?: string; subject?: { name: string }; }

interface StudentUser {
  id: string;
  name: string;
  email: string;
  role: string;
  student: {
    id: string;
    name: string;
    admissionNo: string;
    class: { name: string };
    fatherName: string;
    results?: ResultRecord[];
    fees?: FeeRecord[];
  } | null;
}

export default function StudentPortal() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [user, setUser]         = useState<StudentUser | null>(null);
  const [token, setToken]       = useState("");
  const [activeTab, setActiveTab] = useState<"results" | "fees" | "notices">("results");

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res  = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      const jwt = data.data.token;
      setToken(jwt);
      // Fetch full profile
      const me = await fetch("/api/auth/me", {
        headers: { Authorization: `Bearer ${jwt}` },
      });
      const meData = await me.json();
      setUser(meData.data);
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => { setUser(null); setToken(""); setEmail(""); setPassword(""); };

  if (!user) {
    return (
      <>
        <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="section-subtitle text-saffron-400 mb-2">Secure Login</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Student Portal</h1>
            <p className="text-slate-300">Access your results, fee status, and school notices.</p>
          </div>
        </section>
        <section className="py-16 px-4 bg-navy-50 min-h-[60vh] flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
              <div className="w-16 h-16 bg-navy-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <User size={28} className="text-white" />
              </div>
              <h2 className="font-display font-bold text-2xl text-navy-900 text-center mb-6">Sign In</h2>

              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm mb-4">
                  <AlertCircle size={16} /> {error}
                </div>
              )}

              <form onSubmit={login} className="space-y-4">
                <div>
                  <label className="label">Email Address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    required className="input-field" placeholder="student@example.com" />
                </div>
                <div>
                  <label className="label">Password</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                    required className="input-field" placeholder="Enter your password" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                  {loading ? <><Loader2 size={18} className="animate-spin" /> Signing in...</> : <><LogIn size={18} /> Sign In</>}
                </button>
              </form>

              <div className="mt-6 p-4 bg-navy-50 rounded-xl text-sm text-slate-500 text-center">
                Don&apos;t have an account?{" "}
                <Link href="/contact" className="text-navy-700 font-semibold hover:underline">
                  Contact school office
                </Link>
              </div>
            </div>
            {/* Also can check result publicly */}
            <p className="text-center text-sm text-slate-400 mt-4">
              Or{" "}
              <Link href="/results" className="text-navy-700 font-semibold hover:underline">
                check result without login →
              </Link>
            </p>
          </div>
        </section>
      </>
    );
  }

  const { student } = user;
  const results  = student?.results  || [];
  const fees     = student?.fees     || [];

  const feeStats = {
    paid:    fees.filter((f: FeeRecord) => f.status === "PAID").reduce((s: number, f: FeeRecord) => s + f.amount, 0),
    pending: fees.filter((f: FeeRecord) => f.status === "PENDING" || f.status === "OVERDUE").reduce((s: number, f: FeeRecord) => s + f.amount, 0),
  };

  return (
    <>
      {/* Dashboard header */}
      <div className="bg-navy-900 text-white px-4 py-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-saffron-500 rounded-full flex items-center justify-center font-display font-bold text-navy-900 text-xl">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-lg leading-tight">{student?.name || user.name}</p>
              <p className="text-slate-300 text-sm">
                {student ? `Class ${student.class.name} · Adm. No. ${student.admissionNo}` : user.email}
              </p>
            </div>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-slate-300 hover:text-white text-sm transition-colors">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Stats */}
        {student && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 text-center">
              <p className="text-2xl font-display font-bold text-navy-900">{results.length}</p>
              <p className="text-slate-500 text-sm">Results</p>
            </div>
            <div className="bg-green-50 rounded-2xl p-5 shadow-sm border border-green-100 text-center">
              <p className="text-2xl font-display font-bold text-green-700">₹{feeStats.paid.toLocaleString("en-IN")}</p>
              <p className="text-slate-500 text-sm">Fee Paid</p>
            </div>
            <div className="bg-red-50 rounded-2xl p-5 shadow-sm border border-red-100 text-center col-span-2 sm:col-span-1">
              <p className="text-2xl font-display font-bold text-red-600">₹{feeStats.pending.toLocaleString("en-IN")}</p>
              <p className="text-slate-500 text-sm">Fee Due</p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 bg-navy-50 p-1 rounded-xl mb-6 w-fit">
          {(["results", "fees", "notices"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold capitalize transition-all ${
                activeTab === tab
                  ? "bg-white text-navy-900 shadow-sm"
                  : "text-slate-500 hover:text-navy-700"
              }`}
            >
              {tab === "results" && <BookOpen size={14} className="inline mr-1.5" />}
              {tab === "fees"    && <IndianRupee size={14} className="inline mr-1.5" />}
              {tab === "notices" && <Bell size={14} className="inline mr-1.5" />}
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Results tab */}
        {activeTab === "results" && (
          <div>
            {results.length === 0 ? (
              <div className="text-center py-16 text-slate-400 bg-white rounded-2xl">
                <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
                <p>No results available yet.</p>
                <Link href="/results" className="text-navy-600 text-sm underline mt-2 inline-block">
                  Check result by admission number →
                </Link>
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-navy-900 text-white">
                    <tr>
                      <th className="px-4 py-3 text-left">Subject</th>
                      <th className="px-3 py-3 text-center">Exam</th>
                      <th className="px-3 py-3 text-center">Max</th>
                      <th className="px-3 py-3 text-center">Obtained</th>
                      <th className="px-3 py-3 text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((r: ResultRecord, i: number) => (
                      <tr key={r.id} className={i % 2 === 0 ? "bg-white" : "bg-navy-50"}>
                        <td className="px-4 py-3 font-medium">{r.subject?.name}</td>
                        <td className="px-3 py-3 text-center text-xs text-slate-500">{r.examType?.replace(/_/g, " ")}</td>
                        <td className="px-3 py-3 text-center text-slate-500">{r.maxMarks}</td>
                        <td className="px-3 py-3 text-center font-bold text-navy-900">{r.marksObt}</td>
                        <td className="px-3 py-3 text-center">
                          <span className={`badge text-xs ${
                            r.grade && ["A1","A2"].includes(r.grade) ? "bg-green-100 text-green-700" :
                            r.grade && ["B1","B2"].includes(r.grade) ? "bg-blue-100 text-blue-700" :
                            "bg-yellow-100 text-yellow-700"
                          }`}>{r.grade ?? "—"}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Fees tab */}
        {activeTab === "fees" && (
          <div>
            {fees.length === 0 ? (
              <div className="text-center py-16 text-slate-400 bg-white rounded-2xl">
                <IndianRupee size={40} className="mx-auto mb-3 opacity-30" />
                <p>No fee records found.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {fees.map((f: FeeRecord) => (
                  <div key={f.id} className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-bold text-navy-900">{f.month}</p>
                      <p className="text-slate-400 text-xs mt-0.5">
                        Due: {formatDate(f.dueDate)}
                        {f.paidDate && ` · Paid: ${formatDate(f.paidDate)}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-navy-900">₹{f.amount.toLocaleString("en-IN")}</p>
                      <span className={`badge text-xs mt-1 ${
                        f.status === "PAID"    ? "bg-green-100 text-green-700" :
                        f.status === "OVERDUE" ? "bg-red-100 text-red-700"    :
                        "bg-yellow-100 text-yellow-700"
                      }`}>{f.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Notices tab */}
        {activeTab === "notices" && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
            <Bell size={40} className="mx-auto mb-3 opacity-30 text-navy-400" />
            <p className="text-slate-500 mb-4">View all school announcements on the notices page.</p>
            <Link href="/notices" className="btn-primary inline-flex">
              View Notices <ChevronRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
