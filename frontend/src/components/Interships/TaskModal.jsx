import { useState } from "react";

export default function TaskModal({ task, isFE, onClose, onSubmit, existing }) {
  const [photo, setPhoto] = useState(null);
  const [github, setGithub] = useState(existing?.github || "");
  const [live, setLive] = useState(existing?.live || "");
  const [loading, setLoading] = useState(false);

  const inp = "w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm transition";

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit({ taskId: task.id, photo, github, live });
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4" onClick={onClose}>
      <div className="w-full max-w-md bg-[#13112b] border border-white/15 rounded-2xl p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded-lg">Task {task.id} / 18</span>
            <h3 className="text-white font-bold text-lg mt-2">{task.title}</h3>
            <p className="text-indigo-300 text-sm mt-1">{task.desc}</p>
          </div>
          <button onClick={onClose} className="text-indigo-400 hover:text-white ml-4 shrink-0 text-xl leading-none">✕</button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {isFE && (
            <div>
              <label className="block text-xs text-indigo-300 font-medium mb-1.5">Screenshot / Photo *</label>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-white/25 bg-white/5 px-4 py-3 cursor-pointer hover:border-indigo-400/60 transition">
                <span className="text-sm text-indigo-300 truncate">{photo ? photo.name : existing?.photoName || "Click to upload image"}</span>
                <svg className="w-5 h-5 text-indigo-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <input type="file" accept="image/*" className="hidden" onChange={e => setPhoto(e.target.files?.[0] || null)} />
              </label>
            </div>
          )}
          <div>
            <label className="block text-xs text-indigo-300 font-medium mb-1.5">GitHub Repo Link *</label>
            <input value={github} onChange={e => setGithub(e.target.value)} required className={inp} placeholder="https://github.com/username/repo" />
          </div>
          <div>
            <label className="block text-xs text-indigo-300 font-medium mb-1.5">Live Link {isFE ? "*" : "(optional)"}</label>
            <input value={live} onChange={e => setLive(e.target.value)} required={isFE} className={inp} placeholder="https://your-project.vercel.app" />
          </div>
          <button type="submit" disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white py-2.5 font-semibold hover:from-indigo-600 hover:to-violet-600 transition disabled:opacity-60 mt-2">
            {loading ? "Submitting…" : existing ? "Update Submission" : "Submit Task"}
          </button>
        </form>
      </div>
    </div>
  );
}
