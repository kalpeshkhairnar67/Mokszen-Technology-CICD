import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import TaskModal from "./TaskModal";
import { FRONTEND_TASKS, OTHER_TASKS, isFrontend } from "./tasks";

const API = import.meta.env.VITE_API_BASE_URL?.trim() || "";

const NAV = [
  { id: "overview", label: "Overview", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { id: "offer", label: "🎁 Fee Offer", icon: "M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" },
  { id: "profile", label: "My Profile", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { id: "syllabus", label: "Syllabus", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
  { id: "tasks", label: "My Tasks", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { id: "payment", label: "Payment", icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
];

const MCQ = [
  { q: "What is the time complexity of binary search?", opts: ["O(n)", "O(log n)", "O(n²)", "O(1)"], ans: 1 },
  { q: "Which HTTP method is idempotent but NOT safe?", opts: ["GET", "POST", "PUT", "PATCH"], ans: 2 },
  { q: "In React, what triggers a re-render?", opts: ["Changing a local variable", "Calling setState", "Importing a module", "Adding a comment"], ans: 1 },
  { q: "What does 'git rebase' do?", opts: ["Merges two branches", "Deletes a branch", "Moves commits to a new base", "Resets the working tree"], ans: 2 },
  { q: "Which SQL clause filters grouped results?", opts: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"], ans: 1 },
  { q: "What is a closure in JavaScript?", opts: ["A loop construct", "A function with access to its outer scope", "A CSS property", "An async pattern"], ans: 1 },
  { q: "Which data structure uses LIFO order?", opts: ["Queue", "Linked List", "Stack", "Tree"], ans: 2 },
  { q: "What does CSS 'z-index' control?", opts: ["Zoom level", "Stacking order of elements", "Font size", "Border radius"], ans: 1 },
  { q: "Which hook replaces componentDidMount in React?", opts: ["useState", "useRef", "useEffect", "useContext"], ans: 2 },
  { q: "What is the output of typeof null in JS?", opts: ["'null'", "'undefined'", "'object'", "'boolean'"], ans: 2 },
  { q: "Which algorithm is used in JWT signature?", opts: ["MD5", "SHA-256 with HMAC", "Base64", "AES"], ans: 1 },
  { q: "What does 'async/await' replace in JavaScript?", opts: ["Callbacks and Promises", "For loops", "Class syntax", "Import statements"], ans: 0 },
  { q: "In REST API, status code 401 means?", opts: ["Not Found", "Server Error", "Unauthorized", "Forbidden"], ans: 2 },
  { q: "Which CSS property creates a flex container?", opts: ["display: block", "display: flex", "position: flex", "float: left"], ans: 1 },
  { q: "What is the purpose of useCallback in React?", opts: ["Fetch data", "Memoize a function reference", "Create a ref", "Handle errors"], ans: 1 },
];

function NavItem({ item, active, onClick }) {
  return (
    <button onClick={() => onClick(item.id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active ? "bg-indigo-500/30 text-white border border-indigo-400/30" : "text-indigo-300 hover:bg-white/5 hover:text-white"}`}>
      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
      </svg>
      <span>{item.label}</span>
    </button>
  );
}

function StatCard({ label, value, sub, yellow }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/8 transition">
      <p className="text-xs text-indigo-400 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-lg font-bold ${yellow ? "text-yellow-400" : "text-white"}`}>{value}</p>
      {sub && <p className="text-xs text-indigo-400 mt-0.5">{sub}</p>}
    </div>
  );
}

function InfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="py-3 border-b border-white/5 last:border-0">
      <p className="text-xs text-indigo-400 mb-0.5">{label}</p>
      <p className="text-white text-sm font-medium break-words">{value}</p>
    </div>
  );
}

export default function InternshipDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTask, setSelectedTask] = useState(null);
  const [submissions, setSubmissions] = useState({});
  const [payLoading, setPayLoading] = useState(false);
  const [payError, setPayError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [warning, setWarning] = useState("");
  const [faceWarnings, setFaceWarnings] = useState(0);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [profilePhoto, setProfilePhoto] = useState(null);
  const photoInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const faceIntervalRef = useRef(null);
  const warningRef = useRef({ face: 0, tab: 0 });

  const forceSubmitQuiz = useCallback((answers) => {
    const score = MCQ.reduce((acc, q, i) => acc + (answers[i] === q.ans ? 1 : 0), 0);
    setQuizScore(score);
    setQuizSubmitted(true);
    setQuizStarted(false);
    stopCamera();
  }, []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (faceIntervalRef.current) {
      clearInterval(faceIntervalRef.current);
      faceIntervalRef.current = null;
    }
  };

  // Tab visibility detection
  useEffect(() => {
    if (!quizStarted) return;
    const handleVisibility = () => {
      if (document.hidden) {
        const newCount = warningRef.current.tab + 1;
        warningRef.current.tab = newCount;
        setTabWarnings(newCount);
        if (newCount >= 1) {
          setWarning(`⚠ Tab switch detected! Auto-submitting quiz.`);
          setTimeout(() => {
            setQuizAnswers(prev => { forceSubmitQuiz(prev); return prev; });
          }, 1500);
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [quizStarted, forceSubmitQuiz]);

  // Face detection via canvas pixel sampling
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      // Use face detection API if available, else skip
      if (typeof window.FaceDetector !== "undefined") {
        const detector = new window.FaceDetector();
        faceIntervalRef.current = setInterval(async () => {
          if (!videoRef.current) return;
          try {
            const faces = await detector.detect(videoRef.current);
            if (faces.length > 1) {
              const newCount = warningRef.current.face + 1;
              warningRef.current.face = newCount;
              setFaceWarnings(newCount);
              if (newCount >= 4) {
                setWarning("🚨 Multiple persons detected 4 times. Auto-submitting!");
                setTimeout(() => {
                  setQuizAnswers(prev => { forceSubmitQuiz(prev); return prev; });
                }, 1500);
              } else {
                setWarning(`⚠ Warning ${newCount}/3: Another person detected in frame!`);
                setTimeout(() => setWarning(""), 3000);
              }
            } else if (faces.length === 0) {
              setWarning("👁 Please stay in front of the camera.");
              setTimeout(() => setWarning(""), 2000);
            }
          } catch (_) {}
        }, 3000);
      }
    } catch (_) {
      setWarning("Camera access denied. Quiz will still be monitored for tab switches.");
    }
  };

  // Cleanup on unmount or tab change
  useEffect(() => {
    if (!quizStarted) { stopCamera(); }
    return () => stopCamera();
  }, [quizStarted]);

  useEffect(() => {
    const stored = localStorage.getItem("internship_user");
    if (!stored) { navigate("/internships"); return; }
    setUser(JSON.parse(stored));
    const subs = localStorage.getItem("internship_submissions");
    if (subs) setSubmissions(JSON.parse(subs));
    const photo = localStorage.getItem("internship_profile_photo");
    if (photo) setProfilePhoto(photo);
  }, [navigate]);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setProfilePhoto(dataUrl);
      localStorage.setItem("internship_profile_photo", dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const logout = () => { localStorage.removeItem("internship_user"); navigate("/internships"); };

  const handlePay = async () => {
    setPayError(""); setPayLoading(true);
    try {
      const res = await fetch(`${API}/api/internship/create-payment`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, track: user.role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `Error ${res.status}`);
      await new Promise((resolve, reject) => {
        const rzp = new window.Razorpay({
          key: data.key, order_id: data.orderId, amount: data.amount,
          currency: data.currency || "INR", name: "Mokszen Technology",
          description: `${user.role} Internship`,
          prefill: { name: user.fullName, email: user.email, contact: user.mobile },
          theme: { color: "#6366f1" },
          handler: async (response) => {
            try {
              const cf = await fetch(`${API}/api/internship/confirm-payment`, {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: user.email, razorpayOrderId: response.razorpay_order_id, razorpayPaymentId: response.razorpay_payment_id, razorpaySignature: response.razorpay_signature }),
              });
              if (!cf.ok) throw new Error("Confirmation failed.");
              const updated = { ...user, paymentStatus: "paid" };
              localStorage.setItem("internship_user", JSON.stringify(updated));
              setUser(updated); resolve();
            } catch (e) { reject(e); }
          },
          modal: { ondismiss: () => reject(new Error("Payment cancelled.")) },
        });
        rzp.open();
      });
    } catch (err) { setPayError(err.message); }
    finally { setPayLoading(false); }
  };

  const handleTaskSubmit = async ({ taskId, photo, github, live }) => {
    const fd = new FormData();
    fd.append("email", user.email); fd.append("taskId", taskId);
    fd.append("github", github); fd.append("live", live);
    if (photo) fd.append("photo", photo);
    try { await fetch(`${API}/api/internship/submit-task`, { method: "POST", body: fd }); } catch (_) {}
    const updated = { ...submissions, [taskId]: { github, live, photoName: photo?.name || submissions[taskId]?.photoName, submittedAt: new Date().toISOString() } };
    setSubmissions(updated);
    localStorage.setItem("internship_submissions", JSON.stringify(updated));
    setSelectedTask(null);
  };

  if (!user) return null;

  const isPending = user.paymentStatus !== "paid";
  const fe = isFrontend(user.role);
  const tasks = fe ? FRONTEND_TASKS : OTHER_TASKS;
  const completedCount = Object.keys(submissions).length;
  const pendingCount = 18 - completedCount;
  const progress = Math.round((completedCount / 18) * 100);

  const goTab = (id) => { setActiveTab(id); setSidebarOpen(false); };

  return (
    <div className="min-h-screen bg-[#0d0b1e] flex">
      {selectedTask && <TaskModal task={selectedTask} isFE={fe} existing={submissions[selectedTask.id]} onClose={() => setSelectedTask(null)} onSubmit={handleTaskSubmit} />}

      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-20 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* SIDEBAR */}
      <aside className={`fixed top-0 left-0 h-full w-64 z-30 bg-[#13112b] border-r border-white/10 flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:z-auto`}>
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/10">
          <p className="text-white font-bold text-lg tracking-tight">Mokszen</p>
          <p className="text-indigo-400 text-xs mt-0.5">Internship Portal</p>
        </div>

        {/* Student mini card */}
        <div className="px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 shrink-0 group cursor-pointer" onClick={() => photoInputRef.current?.click()}>
              {profilePhoto
                ? <img src={profilePhoto} alt="profile" className="w-10 h-10 rounded-full object-cover border-2 border-indigo-400/40" />
                : <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-sm">{user.fullName?.[0]?.toUpperCase() || "S"}</div>
              }
              <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">{user.fullName}</p>
              <p className="text-indigo-400 text-xs truncate">{user.role}</p>
            </div>
          </div>
          <div className="mt-3">
            <div className="flex justify-between text-xs text-indigo-400 mb-1">
              <span>Progress</span><span>{completedCount}/18</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5">
              <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-1.5 rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV.map(item => <NavItem key={item.id} item={item} active={activeTab === item.id} onClick={goTab} />)}
        </nav>

        {/* Payment status */}
        <div className="px-4 py-4 border-t border-white/10">
          {isPending ? (
            <button onClick={handlePay} disabled={payLoading}
              className="w-full rounded-xl bg-yellow-400 text-black text-sm font-bold py-2.5 hover:bg-yellow-300 transition disabled:opacity-60">
              {payLoading ? "Opening…" : "⚠ Pay ₹5,000"}
            </button>
          ) : (
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-green-500/10 border border-green-400/20">
              <svg className="w-4 h-4 text-green-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              <span className="text-green-400 text-xs font-semibold">Payment Confirmed</span>
            </div>
          )}
          <button onClick={logout} className="w-full mt-2 text-xs text-indigo-400 hover:text-white py-2 transition">Logout</button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Topbar */}
        <header className="sticky top-0 z-10 bg-[#0d0b1e]/90 backdrop-blur border-b border-white/10 px-4 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-indigo-300 hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div>
              <h1 className="text-white font-bold text-lg capitalize">{activeTab === "overview" ? `Welcome, ${user.fullName?.split(" ")[0]} 👋` : NAV.find(n => n.id === activeTab)?.label}</h1>
              <p className="text-indigo-400 text-xs hidden sm:block">{user.college} · {user.dept}</p>
            </div>
          </div>
          {isPending && (
            <span className="text-xs font-semibold bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 px-3 py-1 rounded-full">Payment Pending</span>
          )}
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 px-4 lg:px-8 py-6">

          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-5">
              {isPending && (
                <div className="rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-4 flex items-start gap-3">
                  <svg className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                  <div className="flex-1">
                    <p className="text-yellow-300 font-semibold text-sm">Payment Pending — ₹5,000 due</p>
                    <p className="text-yellow-200/70 text-xs mt-0.5">Complete payment to unlock task submissions and activate your internship.</p>
                    {payError && <p className="text-red-300 text-xs mt-1">{payError}</p>}
                  </div>
                  <button onClick={handlePay} disabled={payLoading} className="shrink-0 rounded-xl bg-yellow-400 text-black text-sm font-bold px-4 py-2 hover:bg-yellow-300 transition disabled:opacity-60">
                    {payLoading ? "Opening…" : "Pay Now"}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <StatCard label="Role" value={user.role || "—"} />
                <StatCard label="Duration" value={user.duration || "—"} />
                <StatCard label="Mode" value={user.mode || "—"} />
                <StatCard label="Payment" value={isPending ? "Pending" : "Paid"} sub={isPending ? "₹5,000 due" : "₹5,000 ✓"} yellow={isPending} />
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-white font-bold">Task Progress</p>
                  <p className="text-indigo-300 text-sm">{completedCount} / 18 tasks</p>
                </div>
                <div className="w-full bg-white/10 rounded-full h-3 mb-3">
                  <div className="bg-gradient-to-r from-indigo-500 to-violet-500 h-3 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>
                <div className="flex gap-6 text-sm">
                  <span className="text-green-400 font-semibold">✓ {completedCount} Completed</span>
                  <span className="text-yellow-400 font-semibold">⏳ {pendingCount} Pending</span>
                  <span className="text-indigo-300 font-semibold">{progress}%</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-3">Education</p>
                  <InfoRow label="College" value={user.college} />
                  <InfoRow label="Department" value={user.dept} />
                  <InfoRow label="PRN No" value={user.prnNo} />
                  <InfoRow label="Faculty" value={user.faculty} />
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-3">Internship</p>
                  <InfoRow label="HOD / TPO Subject" value={user.hodTpoSubject} />
                  <InfoRow label="Year" value={user.year} />
                  <InfoRow label="Last Year" value={user.lastYear} />
                  <InfoRow label="Aadhar No" value={user.aadharNo} />
                </div>
              </div>
            </div>
          )}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="max-w-2xl space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-16 h-16 shrink-0 group cursor-pointer" onClick={() => photoInputRef.current?.click()}>
                    {profilePhoto
                      ? <img src={profilePhoto} alt="profile" className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-400/40" />
                      : <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold text-2xl">{user.fullName?.[0]?.toUpperCase() || "S"}</div>
                    }
                    <div className="absolute inset-0 rounded-2xl bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-xl">{user.fullName}</h2>
                    <p className="text-indigo-300 text-sm">{user.email}</p>
                    <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-lg mt-1 inline-block">{user.role}</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                  <div>
                    <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">Personal</p>
                    <InfoRow label="Full Name" value={user.fullName} />
                    <InfoRow label="Email" value={user.email} />
                    <InfoRow label="Mobile" value={user.mobile} />
                    <InfoRow label="Date of Birth" value={user.dob} />
                    <InfoRow label="Aadhar No" value={user.aadharNo} />
                    <InfoRow label="Address" value={user.address} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">Education</p>
                    <InfoRow label="College" value={user.college} />
                    <InfoRow label="Faculty" value={user.faculty} />
                    <InfoRow label="Year" value={user.year} />
                    <InfoRow label="Last Year" value={user.lastYear} />
                    <InfoRow label="PRN No" value={user.prnNo} />
                    <InfoRow label="Department" value={user.dept} />
                    <InfoRow label="HOD / TPO Subject" value={user.hodTpoSubject} />
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-3">Internship Details</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <StatCard label="Role" value={user.role || "—"} />
                  <StatCard label="Duration" value={user.duration || "—"} />
                  <StatCard label="Mode" value={user.mode || "—"} />
                </div>
              </div>
            </div>
          )}

          {/* SYLLABUS */}
          {activeTab === "syllabus" && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 px-5 py-3 flex items-center justify-between">
                <p className="text-indigo-200 text-sm">Track: <span className="text-white font-bold">{user.role}</span> · 18 Tasks · {user.duration}</p>
                <span className="text-xs text-indigo-300">{completedCount}/18 done</span>
              </div>
              {tasks.map((t, i) => {
                const done = !!submissions[t.id];
                return (
                  <div key={t.id} className={`rounded-2xl border p-4 flex items-start gap-4 transition ${done ? "border-green-400/25 bg-green-400/5" : "border-white/10 bg-white/5"}`}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${done ? "bg-green-500/25 text-green-400" : "bg-indigo-500/20 text-indigo-300"}`}>
                      {done ? "✓" : i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold text-sm ${done ? "text-green-300" : "text-white"}`}>{t.title}</p>
                      <p className="text-indigo-400 text-xs mt-0.5">{t.desc}</p>
                      {done && (
                        <div className="flex gap-4 mt-2 flex-wrap">
                          {submissions[t.id]?.github && <a href={submissions[t.id].github} target="_blank" rel="noreferrer" className="text-xs text-indigo-300 hover:text-white underline flex items-center gap-1">GitHub ↗</a>}
                          {submissions[t.id]?.live && <a href={submissions[t.id].live} target="_blank" rel="noreferrer" className="text-xs text-green-300 hover:text-white underline flex items-center gap-1">Live ↗</a>}
                        </div>
                      )}
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-lg font-semibold shrink-0 ${done ? "bg-green-500/20 text-green-400" : "bg-yellow-500/15 text-yellow-400"}`}>
                      {done ? "Done" : "Pending"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* TASKS */}
          {activeTab === "tasks" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-white font-bold">Submit Your Tasks</p>
                <p className="text-xs text-indigo-400 bg-white/5 border border-white/10 px-3 py-1 rounded-full">{completedCount}/18 submitted</p>
              </div>
              {isPending && (
                <div className="rounded-xl border border-yellow-400/25 bg-yellow-400/10 px-4 py-3 text-yellow-300 text-sm">
                  ⚠ Complete payment to submit tasks.
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {tasks.map((t) => {
                  const done = !!submissions[t.id];
                  return (
                    <div key={t.id} className={`rounded-2xl border p-4 flex flex-col ${done ? "border-green-400/25 bg-green-400/5" : "border-white/10 bg-white/5"}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-indigo-400 font-medium">Task {t.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-lg font-semibold ${done ? "bg-green-500/20 text-green-400" : "bg-yellow-500/15 text-yellow-400"}`}>
                          {done ? "Submitted" : "Pending"}
                        </span>
                      </div>
                      <p className="text-white text-sm font-semibold mb-1 flex-1">{t.title}</p>
                      <p className="text-indigo-400 text-xs mb-3">{t.desc}</p>
                      {done && (
                        <div className="flex gap-3 mb-3 flex-wrap">
                          {submissions[t.id]?.github && <a href={submissions[t.id].github} target="_blank" rel="noreferrer" className="text-xs text-indigo-300 hover:text-white underline">GitHub ↗</a>}
                          {submissions[t.id]?.live && <a href={submissions[t.id].live} target="_blank" rel="noreferrer" className="text-xs text-green-300 hover:text-white underline">Live ↗</a>}
                        </div>
                      )}
                      <button disabled={isPending} onClick={() => setSelectedTask(t)}
                        className={`w-full rounded-xl py-2 text-sm font-semibold transition ${done ? "border border-indigo-400/30 text-indigo-300 hover:bg-white/5" : "bg-indigo-500/30 text-white hover:bg-indigo-500/50"} disabled:opacity-40 disabled:cursor-not-allowed`}>
                        {done ? "Update" : "Submit"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* OFFER */}
          {activeTab === "offer" && (() => {
            const discount = quizSubmitted ? (quizScore >= 5 ? quizScore : 0) : null;
            const discountAmount = discount ? Math.round(5000 * discount / 100) : 0;
            return (
              <div className="max-w-2xl space-y-5">

                {/* Header info */}
                <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 p-5">
                  <p className="text-white font-bold text-lg mb-1">🎁 Fee Discount Offer</p>
                  <p className="text-indigo-200 text-sm">Answer 15 hard-level MCQs. Your score = your discount % on the ₹5,000 fee.</p>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs">
                    <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full">15 marks → 15% off (₹750)</span>
                    <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full">7 marks → 7% off (₹350)</span>
                    <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full">&lt;5 marks → No discount</span>
                  </div>
                  <div className="mt-3 border-t border-white/10 pt-3 text-xs text-yellow-300 space-y-0.5">
                    <p>📷 Camera required — stay alone in frame</p>
                    <p>🔄 Switching tabs will auto-submit your quiz</p>
                    <p>👥 3 warnings for multiple faces → 4th = auto-submit</p>
                  </div>
                </div>

                {/* Warning banner */}
                {warning && (
                  <div className="rounded-xl border border-red-400/40 bg-red-500/20 px-4 py-3 text-red-300 text-sm font-semibold animate-pulse">
                    {warning}
                  </div>
                )}

                {/* Start screen */}
                {!quizStarted && !quizSubmitted && (
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center space-y-4">
                    <p className="text-white font-bold text-xl">📝 Ready to take the quiz?</p>
                    <p className="text-indigo-300 text-sm">Camera access will be requested. Make sure you are alone and in a well-lit area.</p>
                    <button
                      onClick={() => { setQuizStarted(true); warningRef.current = { face: 0, tab: 0 }; startCamera(); }}
                      className="rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white px-8 py-3 font-bold hover:from-indigo-600 hover:to-violet-600 transition">
                      Start Quiz + Enable Camera
                    </button>
                  </div>
                )}

                {/* Result */}
                {quizSubmitted && (() => {
                  const resetQuiz = () => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                    setQuizScore(0);
                    setQuizStarted(false);
                    warningRef.current = { face: 0, tab: 0 };
                    setFaceWarnings(0);
                    setTabWarnings(0);
                    setWarning("");
                  };
                  return (
                    <div className={`rounded-2xl border p-6 text-center space-y-3 ${
                      discount > 0 ? "border-green-400/30 bg-green-400/10" : "border-red-400/30 bg-red-400/10"
                    }`}>
                      <p className="text-5xl font-black text-white">{quizScore} / 15</p>
                      {discount > 0 ? (
                        <>
                          <p className="text-green-300 font-bold text-lg">🎉 You get {discount}% off!</p>
                          <p className="text-green-200/70 text-sm">Discount: ₹{discountAmount} — Pay only ₹{5000 - discountAmount}</p>
                          <div className="inline-block bg-green-500/20 border border-green-400/30 text-green-300 font-mono font-bold px-4 py-2 rounded-xl text-lg tracking-widest">
                            MOKS{quizScore}OFF
                          </div>
                          <p className="text-green-200/50 text-xs">Use this code during payment</p>
                        </>
                      ) : (
                        <>
                          <p className="text-red-300 font-bold text-base">
                            {quizScore < 5 ? "Score below 5 — No discount this time" : "Quiz submitted"}
                          </p>
                        </>
                      )}
                      <button
                        onClick={resetQuiz}
                        className="mt-2 w-full rounded-xl border border-indigo-400/40 bg-indigo-500/20 text-indigo-200 hover:bg-indigo-500/40 hover:text-white py-2.5 text-sm font-semibold transition">
                        🔁 Try Again
                      </button>
                    </div>
                  );
                })()}

                {/* Active quiz */}
                {quizStarted && !quizSubmitted && (
                  <div className="space-y-4">
                    {/* Camera + warning counters */}
                    <div className="flex items-start gap-3">
                      <div className="relative rounded-xl overflow-hidden border border-white/20 shrink-0" style={{ width: 140, height: 100 }}>
                        <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                        <div className="absolute bottom-1 left-1 text-[10px] bg-black/60 text-green-400 px-1.5 py-0.5 rounded">📷 Live</div>
                      </div>
                      <div className="flex-1 space-y-1.5 text-xs">
                        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${
                          faceWarnings >= 3 ? "border-red-400/40 bg-red-500/20 text-red-300" :
                          faceWarnings > 0 ? "border-yellow-400/40 bg-yellow-500/20 text-yellow-300" :
                          "border-white/10 bg-white/5 text-indigo-300"
                        }`}>
                          👥 Face warnings: {faceWarnings}/3 {faceWarnings >= 3 && "— Next = Auto Submit!"}
                        </div>
                        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${
                          tabWarnings > 0 ? "border-red-400/40 bg-red-500/20 text-red-300" : "border-white/10 bg-white/5 text-indigo-300"
                        }`}>
                          🔄 Tab switches: {tabWarnings} — Any switch = Auto Submit
                        </div>
                        <div className="px-3 py-2 rounded-xl border border-white/10 bg-white/5 text-indigo-300">
                          ✅ Answered: {Object.keys(quizAnswers).length}/15
                        </div>
                      </div>
                    </div>

                    {MCQ.map((q, i) => (
                      <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-white text-sm font-semibold mb-3"><span className="text-indigo-400 mr-2">Q{i + 1}.</span>{q.q}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.opts.map((opt, j) => (
                            <button key={j} type="button"
                              onClick={() => setQuizAnswers(a => ({ ...a, [i]: j }))}
                              className={`text-left px-3 py-2 rounded-xl text-sm border transition-all ${
                                quizAnswers[i] === j
                                  ? "border-indigo-400 bg-indigo-500/30 text-white"
                                  : "border-white/10 bg-white/5 text-indigo-200 hover:border-indigo-400/50"
                              }`}>
                              <span className="text-indigo-400 font-bold mr-2">{String.fromCharCode(65 + j)}.</span>{opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}

                    <button
                      disabled={Object.keys(quizAnswers).length < 15}
                      onClick={() => forceSubmitQuiz(quizAnswers)}
                      className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white py-3 font-bold hover:from-indigo-600 hover:to-violet-600 transition disabled:opacity-40 disabled:cursor-not-allowed">
                      Submit Quiz ({Object.keys(quizAnswers).length}/15 answered)
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

          {/* PAYMENT */}
          {activeTab === "payment" && (
            <div className="max-w-md space-y-4">
              <div className={`rounded-2xl border p-5 ${isPending ? "border-yellow-400/30 bg-yellow-400/10" : "border-green-400/30 bg-green-400/10"}`}>
                <p className={`font-bold text-lg ${isPending ? "text-yellow-300" : "text-green-300"}`}>
                  {isPending ? "⚠ Payment Pending" : "✓ Payment Confirmed"}
                </p>
                <p className={`text-sm mt-1 ${isPending ? "text-yellow-200/70" : "text-green-200/70"}`}>
                  {isPending ? "Your registration fee of ₹5,000 is due." : "Your ₹5,000 registration fee has been received."}
                </p>
                {payError && <p className="text-red-300 text-xs mt-2">{payError}</p>}
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3">
                {[["Amount", "₹5,000"], ["Status", isPending ? "Pending" : "Paid"], ["Internship", user.role], ["Duration", user.duration]].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-sm border-b border-white/5 pb-2 last:border-0 last:pb-0">
                    <span className="text-indigo-400">{l}</span>
                    <span className={`font-semibold ${l === "Status" && isPending ? "text-yellow-400" : l === "Status" ? "text-green-400" : "text-white"}`}>{v}</span>
                  </div>
                ))}
              </div>
              {isPending && (
                <button onClick={handlePay} disabled={payLoading}
                  className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white py-3 font-bold hover:from-indigo-600 hover:to-violet-600 transition disabled:opacity-60">
                  {payLoading ? "Opening Razorpay…" : "Pay ₹5,000 Now"}
                </button>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
