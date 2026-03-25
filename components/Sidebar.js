"use client";

const SUBJECT_COLORS = {
  Mathematics: "bg-blue-500",
  Physics: "bg-purple-500",
  Chemistry: "bg-green-500",
  "Computer Science": "bg-indigo-500",
  English: "bg-yellow-500",
  History: "bg-red-500",
  Biology: "bg-teal-500",
  Economics: "bg-orange-500",
};

export default function Sidebar({ subjects, activeSubject, onSelectSubject, notes }) {
  const getCount = (subject) =>
    subject === "All"
      ? notes.length
      : notes.filter((n) => n.subject === subject).length;

  return (
    <aside className="w-64 min-h-screen flex flex-col gap-2 p-4 border-r border-slate-700 bg-slate-900">
      <div className="flex items-center gap-2 mb-6 px-2">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">N</div>
        <span className="text-white font-semibold text-lg">NotesMgr</span>
      </div>

      <p className="text-xs text-slate-500 uppercase tracking-widest px-2 mb-1">Subjects</p>

      {["All", ...subjects].map((subject) => (
        <button
          key={subject}
          onClick={() => onSelectSubject(subject)}
          className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all duration-150 cursor-pointer
            ${activeSubject === subject
              ? "bg-indigo-600 text-white font-medium"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
        >
          <div className="flex items-center gap-2">
            {subject !== "All" && (
              <span className={`w-2 h-2 rounded-full ${SUBJECT_COLORS[subject] || "bg-slate-400"}`} />
            )}
            {subject === "All" && <span className="text-base">📚</span>}
            <span>{subject}</span>
          </div>
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeSubject === subject ? "bg-indigo-500" : "bg-slate-700 text-slate-400"}`}>
            {getCount(subject)}
          </span>
        </button>
      ))}
    </aside>
  );
}
