import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_API_BASE_URL?.trim() || "";

async function api(path, body) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Error ${res.status}`);
  return data;
}

const inputCls = "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white/15 transition-all";
const btnCls = "w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white py-2.5 font-semibold hover:from-indigo-600 hover:to-violet-600 transition-all shadow-lg hover:shadow-indigo-500/30 disabled:opacity-60 disabled:cursor-not-allowed";

function Label({ children }) {
  return <label className="block text-sm font-medium text-indigo-100 mb-1.5">{children}</label>;
}

function ErrorBox({ msg }) {
  if (!msg) return null;
  return (
    <div className="mb-4 flex items-start gap-2 text-sm text-red-200 bg-red-500/20 border border-red-400/30 rounded-xl px-4 py-3">
      <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
      {msg}
    </div>
  );
}

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

function EyeIcon({ open }) {
  return open ? (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0112 4.5c4.756 0 8.774 3.162 10.066 7.5a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
  ) : (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

/* ── STEP 1: Email entry ── */
function StepEmail({ onNext }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api("/api/internship/send-otp", { email });
      onNext(email);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Create your account</h2>
        <p className="text-sm text-indigo-200 mt-1">Enter your email to receive a verification code.</p>
      </div>
      <ErrorBox msg={error} />
      <form onSubmit={submit} className="space-y-4">
        <div>
          <Label>Email address</Label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="you@example.com" required />
        </div>
        <button type="submit" disabled={loading} className={btnCls}>
          {loading && <Spinner />}
          {loading ? "Sending OTP…" : "Send Verification Code"}
        </button>
      </form>
    </>
  );
}

/* ── STEP 2: OTP verification ── */
function StepOTP({ email, onNext, onBack }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resending, setResending] = useState(false);
  const inputs = useRef([]);

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) inputs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  const submit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) return setError("Enter the full 6-digit code.");
    setError("");
    setLoading(true);
    try {
      await api("/api/internship/verify-otp", { email, otp: code });
      onNext();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setResending(true);
    setError("");
    try {
      await api("/api/internship/send-otp", { email });
    } catch (err) {
      setError(err.message);
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Verify your email</h2>
        <p className="text-sm text-indigo-200 mt-1">We sent a 6-digit code to <span className="text-white font-medium">{email}</span></p>
      </div>
      <ErrorBox msg={error} />
      <form onSubmit={submit} className="space-y-5">
        <div className="flex gap-2 justify-between">
          {otp.map((d, i) => (
            <input
              key={i}
              ref={(el) => (inputs.current[i] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-12 h-12 text-center text-xl font-bold rounded-xl border border-white/20 bg-white/10 text-white focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
            />
          ))}
        </div>
        <button type="submit" disabled={loading} className={btnCls}>
          {loading && <Spinner />}
          {loading ? "Verifying…" : "Verify Code"}
        </button>
      </form>
      <div className="flex items-center justify-between mt-4 text-sm text-indigo-300">
        <button onClick={onBack} className="hover:text-white transition">← Change email</button>
        <button onClick={resend} disabled={resending} className="hover:text-white transition">
          {resending ? "Resending…" : "Resend code"}
        </button>
      </div>
    </>
  );
}

/* ── STEP 3: Set Password ── */
function StepSetPassword({ email, onNext, onBack }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showCfm, setShowCfm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setError("");
    setLoading(true);
    try {
      await api("/api/internship/set-password", { email, password });
      onNext();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Set your password</h2>
        <p className="text-sm text-indigo-200 mt-1">Choose a password you'll use to log in.</p>
      </div>
      <ErrorBox msg={error} />
      <form onSubmit={submit} className="space-y-4">
        <div>
          <Label>Password *</Label>
          <div className="relative">
            <input type={showPwd ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
              className={`${inputCls} pr-11`} placeholder="Min. 8 characters" required />
            <button type="button" onClick={() => setShowPwd(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-300 hover:text-white transition">
              <EyeIcon open={showPwd} />
            </button>
          </div>
        </div>
        <div>
          <Label>Confirm Password *</Label>
          <div className="relative">
            <input type={showCfm ? "text" : "password"} value={confirm} onChange={e => setConfirm(e.target.value)}
              className={`${inputCls} pr-11`} placeholder="Re-enter password" required />
            <button type="button" onClick={() => setShowCfm(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-300 hover:text-white transition">
              <EyeIcon open={showCfm} />
            </button>
          </div>
          {confirm && password !== confirm && <p className="text-xs text-red-300 mt-1">Passwords do not match</p>}
          {confirm && password === confirm && <p className="text-xs text-green-400 mt-1">✓ Passwords match</p>}
        </div>
        <button type="submit" disabled={loading} className={btnCls}>
          {loading && <Spinner />}
          {loading ? "Saving…" : "Set Password & Continue"}
        </button>
      </form>
      <button onClick={onBack} className="mt-4 text-sm text-indigo-300 hover:text-white transition">← Back</button>
    </>
  );
}

const ROLES = ["Java Developer", "React Developer", "Angular Developer", "Full Stack Developer", "UI/UX Designer", "Other"];
const DURATIONS = ["45 Days", "180 Days"];
const MODES = ["On-site", "Hybrid", "Remote"];
const SEMESTERS = ["1st Year", "2nd Year", "3rd Year", "Final Year", "Passed Out"];

function SectionTitle({ num, title }) {
  return (
    <div className="flex items-center gap-3 mb-4 mt-6 first:mt-0">
      <span className="w-7 h-7 rounded-full bg-indigo-500/30 border border-indigo-400/50 text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0">{num}</span>
      <span className="text-sm font-bold text-indigo-300 uppercase tracking-wider">{title}</span>
    </div>
  );
}

const UPLOAD_ICON = (
  <svg className="w-5 h-5 text-indigo-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

function FileUpload({ label, file, onChange, accept = ".pdf,.jpg,.jpeg,.png", required }) {
  return (
    <div>
      <Label>{label}{required && " *"}</Label>
      <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/30 bg-white/5 px-4 py-3 cursor-pointer hover:border-indigo-400/60 transition">
        <span className="text-sm text-indigo-300 truncate">{file ? file.name : "Click to upload"}</span>
        {UPLOAD_ICON}
        <input type="file" accept={accept} className="hidden" onChange={e => onChange(e.target.files?.[0] || null)} />
      </label>
    </div>
  );
}

/* ── STEP 3: Registration form ── */
function StepRegister({ email, onNext }) {
  const [form, setForm] = useState({
    // 1. Profile
    fullName: "", mobile: "", address: "", dob: "", aadharNo: "",
    // 2. Education
    college: "", faculty: "", year: "", lastYear: "", prnNo: "",
    dept: "", hodTpoSubject: "",
    // 3. Internship
    role: "", duration: "", mode: "",
  });
  const [collegeLetter, setCollegeLetter] = useState(null);
  const [declaration, setDeclaration] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const sel = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.role) return setError("Please select an internship role.");
    if (!form.duration) return setError("Please select internship duration.");
    if (!form.mode) return setError("Please select preferred mode.");
    if (!collegeLetter) return setError("Please upload the college letter.");
    if (!declaration) return setError("Please confirm the declaration.");
    setError("");
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      fd.append("email", email);
      fd.append("collegeLetter", collegeLetter);
      const res = await fetch(`${API}/api/internship/register`, { method: "POST", body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `Error ${res.status}`);
      // Merge backend response with form data (backend may return enriched user object)
      const serverUser = data.user || data.data || {};
      onNext({ ...form, ...serverUser });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-white">Internship Application</h2>
        <p className="text-sm text-indigo-200 mt-1">Fill in all required fields to apply.</p>
      </div>
      <ErrorBox msg={error} />
      <form onSubmit={submit} className="space-y-3">

        {/* 1. Profile */}
        <SectionTitle num="1" title="Profile" />
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2"><Label>Full Name *</Label><input value={form.fullName} onChange={set("fullName")} className={inputCls} placeholder="Your full name" required /></div>
          <div className="col-span-2"><Label>Email Address *</Label><input value={email} className={`${inputCls} opacity-60`} readOnly /></div>
          <div><Label>Mobile Number *</Label><input type="tel" value={form.mobile} onChange={set("mobile")} className={inputCls} placeholder="10-digit" maxLength={10} pattern="[0-9]{10}" required /></div>
          <div><Label>Date of Birth *</Label><input type="date" value={form.dob} onChange={set("dob")} className={inputCls} required /></div>
          <div className="col-span-2"><Label>Address *</Label><textarea value={form.address} onChange={set("address")} className={inputCls} rows={2} placeholder="Full address" required /></div>
          <div className="col-span-2"><Label>Aadhar Number *</Label><input value={form.aadharNo} onChange={set("aadharNo")} className={inputCls} placeholder="12-digit Aadhar number" maxLength={12} pattern="[0-9]{12}" required /></div>
        </div>

        {/* 2. Education */}
        <SectionTitle num="2" title="Education Details" />
        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2"><Label>College Name *</Label><input value={form.college} onChange={set("college")} className={inputCls} placeholder="College / University name" required /></div>
          <div><Label>Faculty *</Label><input value={form.faculty} onChange={set("faculty")} className={inputCls} placeholder="e.g. Engineering" required /></div>
          <div><Label>Year *</Label><input value={form.year} onChange={set("year")} className={inputCls} placeholder="e.g. 2nd Year" required /></div>
          <div><Label>Last Year *</Label><input value={form.lastYear} onChange={set("lastYear")} className={inputCls} placeholder="e.g. 2024" maxLength={4} pattern="[0-9]{4}" required /></div>
          <div><Label>PRN No *</Label><input value={form.prnNo} onChange={set("prnNo")} className={inputCls} placeholder="PRN number" required /></div>
          <div><Label>Department *</Label><input value={form.dept} onChange={set("dept")} className={inputCls} placeholder="e.g. CSE, IT" required /></div>
          <div><Label>HOD / TPO Subject *</Label><input value={form.hodTpoSubject} onChange={set("hodTpoSubject")} className={inputCls} placeholder="Subject name" required /></div>
          <div className="col-span-2">
            <FileUpload label="College Letter" file={collegeLetter} onChange={setCollegeLetter} accept=".pdf,.jpg,.jpeg,.png" required />
          </div>
        </div>

        {/* 3. Internship Details */}
        <SectionTitle num="3" title="Internship Details" />
        <div className="space-y-3">
          <div>
            <Label>Internship Role *</Label>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.map(r => (
                <button key={r} type="button" onClick={() => sel("role", r)}
                  className={`rounded-xl border px-3 py-2 text-sm font-medium transition-all text-left ${
                    form.role === r ? "border-indigo-400 bg-indigo-500/30 text-white" : "border-white/20 bg-white/5 text-indigo-200 hover:border-indigo-400/60"
                  }`}>{r}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Duration *</Label>
              <div className="flex gap-2">
                {DURATIONS.map(d => (
                  <button key={d} type="button" onClick={() => sel("duration", d)}
                    className={`flex-1 rounded-xl border py-2 text-sm font-medium transition-all ${
                      form.duration === d ? "border-indigo-400 bg-indigo-500/30 text-white" : "border-white/20 bg-white/5 text-indigo-200"
                    }`}>{d}</button>
                ))}
              </div>
            </div>
            <div>
              <Label>Preferred Mode *</Label>
              <select value={form.mode} onChange={set("mode")} className={inputCls} required>
                <option value="" className="bg-[#302b63]">Select</option>
                {MODES.map(m => <option key={m} value={m} className="bg-[#302b63]">{m}</option>)}
              </select>
            </div>
          </div>
          {form.duration && (
            <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-sm text-indigo-200">
              Intership Fee: <span className="text-white font-bold">₹5,000</span>
            </div>
          )}
        </div>

        {/* 4. Declaration */}
        <SectionTitle num="4" title="Declaration" />
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" checked={declaration} onChange={e => setDeclaration(e.target.checked)} className="mt-1 w-4 h-4 accent-indigo-500" />
          <span className="text-sm text-indigo-200">I confirm that the information provided above is accurate and complete.</span>
        </label>

        <button type="submit" disabled={loading} className={`${btnCls} mt-4`}>
          {loading && <Spinner />}
          {loading ? "Submitting…" : "Submit Application"}
        </button>
      </form>
    </>
  );
}

/* ── STEP 4: Payment ── */
function StepPayment({ email, form, onNext }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const pay = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await api("/api/internship/create-payment", { email, track: form.role });
      await new Promise((resolve, reject) => {
        const rzp = new window.Razorpay({
          key: data.key,
          order_id: data.orderId,
          amount: data.amount,
          currency: data.currency || "INR",
          name: "Mokszen Technology",
          description: `${form.role} Internship Registration`,
          prefill: { name: form.fullName, email, contact: form.mobile },
          theme: { color: "#6366f1" },
          handler: async (response) => {
            try {
              await api("/api/internship/confirm-payment", {
                email,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              });
              resolve();
            } catch (e) { reject(e); }
          },
          modal: { ondismiss: () => reject(new Error("Payment cancelled.")) },
        });
        rzp.open();
      });
      onNext();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Complete Payment</h2>
        <p className="text-sm text-indigo-200 mt-1">One-time internship registration fee to confirm your seat.</p>
      </div>
      <ErrorBox msg={error} />

      {/* Summary card */}
      <div className="rounded-2xl border border-white/20 bg-white/5 p-5 mb-6 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-indigo-300">Candidate</span>
          <span className="text-white font-semibold">{form.fullName}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-indigo-300">Email</span>
          <span className="text-white font-semibold">{email}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-indigo-300">Role</span>
          <span className="text-white font-semibold">{form.role}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-indigo-300">Duration</span>
          <span className="text-white font-semibold">{form.duration}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-indigo-300">Mode</span>
          <span className="text-white font-semibold">{form.mode}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-indigo-300">College</span>
          <span className="text-white font-semibold">{form.college}</span>
        </div>
        <div className="border-t border-white/10 pt-3 flex justify-between text-base font-bold">
          <span className="text-white">Registration Fee</span>
          <span className="text-indigo-300 text-lg">₹ 5,000</span>
        </div>
      </div>

      {/* What you get */}
      <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-4 mb-6">
        <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-2">What's included</p>
        <ul className="space-y-1.5">
          {[
            "Internship offer letter",
            "Mentorship from industry experts",
            "Certificate of completion",
            "Login credentials sent to your email",
          ].map(item => (
            <li key={item} className="flex items-center gap-2 text-sm text-indigo-100">
              <svg className="w-4 h-4 text-green-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <button onClick={pay} disabled={loading} className={btnCls}>
        {loading && <Spinner />}
        {loading ? "Opening payment…" : "Pay ₹5,000 & Confirm Registration"}
      </button>

      <p className="text-xs text-indigo-400 text-center mt-3">
        Secured by Razorpay · Use your email and password to log in after payment.
      </p>
    </>
  );
}

/* ── STEP 5: Success ── */
function StepSuccess({ email }) {
  return (
    <div className="text-center py-6">
      <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-5">
        <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold text-white mb-2">You're registered!</h2>
      <p className="text-indigo-200 text-sm mb-1">Registration complete for</p>
      <p className="text-white font-semibold mb-4">{email}</p>
      <p className="text-indigo-300 text-xs">You can now log in with your email and the password you set.</p>
    </div>
  );
}

/* ── LOGIN ── */
function LoginForm({ onSwitchToRegister }) {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API}/api/internship/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userId, password }),
      });
      const data = await res.json().catch(() => ({}));

      const isPendingPayment =
        typeof data.message === "string" &&
        data.message.toLowerCase().includes("payment");

      if (!res.ok && !isPendingPayment) throw new Error(data.message || `Error ${res.status}`);

      // Backend returns user data either on success or inside the payment-pending error response
      const backendUser = data.user || data.data || data;
      const existing = JSON.parse(localStorage.getItem("internship_user") || "{}");
      const registration = JSON.parse(localStorage.getItem("internship_registration") || "{}");
      const user = {
        ...registration,
        ...existing,
        ...backendUser,
        email: userId,
        paymentStatus: isPendingPayment ? "pending" : "paid",
      };
      // Remove non-user keys that come from the response envelope
      delete user.success;
      delete user.message;
      localStorage.setItem("internship_user", JSON.stringify(user));
      navigate("/internships/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Welcome to Mokszen</h2>
        <p className="text-sm text-indigo-200 mt-1">Sign in with your email and the password you set during registration.</p>
      </div>
      <ErrorBox msg={error} />
      <form onSubmit={submit} className="space-y-4">
        <div>
          <Label>User ID (email)</Label>
          <input type="text" value={userId} onChange={(e) => setUserId(e.target.value)} className={inputCls} placeholder="you@example.com" required />
        </div>
        <div>
          <Label>Password</Label>
          <div className="relative">
            <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputCls} pr-11`} required />
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-300 hover:text-white transition">
              <EyeIcon open={showPassword} />
            </button>
          </div>
        </div>
        <button type="submit" disabled={submitting} className={btnCls}>
          {submitting && <Spinner />}
          {submitting ? "Logging in…" : "Login"}
        </button>
      </form>
      <p className="text-sm text-indigo-300 mt-5 text-center">
        Not registered yet?{" "}
        <button onClick={onSwitchToRegister} className="text-white font-semibold hover:underline">Register here</button>
      </p>
    </>
  );
}

/* ── REGISTER FLOW ORCHESTRATOR ── */
function RegisterFlow({ onSwitchToLogin, onStepChange }) {
  const navigate = useNavigate();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [formData, setFormData] = useState(null);

  const go = (s) => { setStep(s); onStepChange(s); };

  if (step === "email") return <StepEmail onNext={(e) => { setEmail(e); go("otp"); }} />;
  if (step === "otp") return <StepOTP email={email} onNext={() => go("password")} onBack={() => go("email")} />;
  if (step === "password") return <StepSetPassword email={email} onNext={() => go("form")} onBack={() => go("otp")} />;
  if (step === "form") return <StepRegister email={email} onNext={(f) => {
    const user = { ...f, email, paymentStatus: "pending" };
    localStorage.setItem("internship_user", JSON.stringify(user));
    // Also save a backup so login can restore it if backend doesn't return full profile
    localStorage.setItem("internship_registration", JSON.stringify(user));
    navigate("/internships/dashboard");
  }} />;
}

/* ── STEP INDICATOR ── */
function StepDots({ step }) {
  const steps = ["email", "otp", "password", "form", "payment", "success"];
  const idx = steps.indexOf(step);
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      {steps.slice(0, 5).map((_, i) => (
        <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i <= idx ? "w-6 bg-indigo-400" : "w-3 bg-white/20"}`} />
      ))}
    </div>
  );
}

/* ── ROOT ── */
export default function SproutAuth() {
  const [mode, setMode] = useState("login");
  const [regStep, setRegStep] = useState("email");

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] flex items-center justify-center px-4 pt-20 pb-10">
      <div className="w-full max-w-2xl">
        {/* Tab switcher */}
        <div className="flex bg-white/10 rounded-full p-1 mb-6">
          <button onClick={() => setMode("login")} className={`flex-1 py-2 text-sm font-semibold rounded-full transition ${mode === "login" ? "bg-white/20 text-white" : "text-indigo-300"}`}>
            Login
          </button>
          <button onClick={() => { setMode("register"); setRegStep("email"); }} className={`flex-1 py-2 text-sm font-semibold rounded-full transition ${mode === "register" ? "bg-white/20 text-white" : "text-indigo-300"}`}>
            Register
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl">
          {mode === "register" && <StepDots step={regStep} />}
          {mode === "login"
            ? <LoginForm onSwitchToRegister={() => setMode("register")} />
            : <RegisterFlow onSwitchToLogin={() => setMode("login")} onStepChange={setRegStep} />
          }
        </div>
      </div>
    </div>
  );
}
