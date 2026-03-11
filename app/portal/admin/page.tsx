"use client";
// app/portal/admin/page.tsx
import { useState } from "react";
import { Shield, LogIn, Loader2, AlertCircle, Users, BookOpen, Bell, FileText, MessageSquare, Image, Calendar, GraduationCap } from "lucide-react";

const adminModules = [
  { icon: Users,         label: "Students",      desc: "Manage student records, admissions",     href: "#students"  },
  { icon: GraduationCap, label: "Results",        desc: "Enter and publish exam results",          href: "#results"   },
  { icon: Bell,          label: "Notices",        desc: "Post announcements and circulars",        href: "#notices"   },
  { icon: FileText,      label: "Admissions",     desc: "Review and process enquiries",            href: "#admissions"},
  { icon: MessageSquare, label: "Contact Msgs",   desc: "Read and reply to contact messages",      href: "#contacts"  },
  { icon: Image,         label: "Gallery",        desc: "Add and manage school photos",            href: "#gallery"   },
  { icon: Calendar,      label: "Events",         desc: "Create and publish school events",        href: "#events"    },
  { icon: BookOpen,      label: "Faculty",        desc: "Add and manage teacher profiles",         href: "#teachers"  },
];

export default function AdminPanel() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [token, setToken]       = useState("");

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
      if (!["ADMIN", "TEACHER"].includes(data.data.user.role)) {
        throw new Error("Access denied. Admin or Teacher credentials required.");
      }
      setToken(data.data.token);
      setLoggedIn(true);
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  if (!loggedIn) {
    return (
      <>
        <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="section-subtitle text-saffron-400 mb-2">Administration</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl mb-4">Admin Panel</h1>
            <p className="text-slate-300">Restricted access — authorized personnel only.</p>
          </div>
        </section>
        <section className="py-16 px-4 bg-navy-50 min-h-[60vh] flex items-center justify-center">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100">
              <div className="w-16 h-16 bg-navy-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield size={28} className="text-saffron-400" />
              </div>
              <h2 className="font-display font-bold text-2xl text-navy-900 text-center mb-6">Admin Login</h2>

              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm mb-4">
                  <AlertCircle size={16} /> {error}
                </div>
              )}

              <form onSubmit={login} className="space-y-4">
                <div>
                  <label className="label">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                    required className="input-field" placeholder="admin@anshumemorial.in" />
                </div>
                <div>
                  <label className="label">Password</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                    required className="input-field" placeholder="Enter admin password" />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                  {loading ? <><Loader2 size={18} className="animate-spin" /> Signing in...</> : <><LogIn size={18} /> Sign In</>}
                </button>
              </form>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="bg-navy-900 text-white px-4 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-saffron-400" />
            <span className="font-bold">Admin Dashboard</span>
          </div>
          <button onClick={() => { setLoggedIn(false); setToken(""); }}
            className="text-slate-300 hover:text-white text-sm transition-colors">
            Sign Out
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10">
          <p className="section-subtitle mb-2">Management</p>
          <h2 className="section-title">Admin Modules</h2>
          <p className="text-slate-500 mt-2 text-sm">
            Use the REST API below to manage content. A full admin UI is coming soon.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {adminModules.map(({ icon: Icon, label, desc }) => (
            <div key={label} className="bg-white rounded-2xl p-5 border border-slate-100 hover:shadow-md hover:border-navy-200 transition-all">
              <div className="w-10 h-10 bg-navy-100 rounded-xl flex items-center justify-center mb-3">
                <Icon size={20} className="text-navy-700" />
              </div>
              <p className="font-bold text-navy-900 text-sm">{label}</p>
              <p className="text-slate-400 text-xs mt-0.5">{desc}</p>
            </div>
          ))}
        </div>

        {/* API Quick Reference */}
        <div className="bg-navy-950 text-white rounded-2xl p-6">
          <h3 className="font-display font-bold text-xl mb-4 text-saffron-300">API Quick Reference</h3>
          <p className="text-slate-400 text-sm mb-4">
            Use these endpoints with your JWT token: <code className="bg-white/10 px-2 py-0.5 rounded text-xs">Authorization: Bearer {token.slice(0,20)}...</code>
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
            {[
              ["GET",  "POST", "/api/students"],
              ["GET",  "POST", "/api/notices"],
              ["GET",  "POST", "/api/events"],
              ["GET",  "POST", "/api/gallery"],
              ["POST",  null,  "/api/results"],
              ["GET",   null,  "/api/admissions?status=PENDING"],
              ["GET",   null,  "/api/contact?status=UNREAD"],
            ].map(([m1, m2, path], i) => (
              <div key={i} className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
                <span className="text-green-400">{m1}</span>
                {m2 && <span className="text-yellow-400">{m2}</span>}
                <span className="text-slate-300 flex-1 truncate">{path}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
