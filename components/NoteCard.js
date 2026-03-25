"use client";

const SUBJECT_BADGE = {
  Mathematics: "bg-blue-900 text-blue-300",
  Physics: "bg-purple-900 text-purple-300",
  Chemistry: "bg-green-900 text-green-300",
  "Computer Science": "bg-indigo-900 text-indigo-300",
  English: "bg-yellow-900 text-yellow-300",
  History: "bg-red-900 text-red-300",
  Biology: "bg-teal-900 text-teal-300",
  Economics: "bg-orange-900 text-orange-300",
};

export default function NoteCard({ note, onEdit, onDelete }) {
  const badgeClass = SUBJECT_BADGE[note.subject] || "bg-slate-700 text-slate-300";

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col gap-3 hover:border-indigo-500 transition-all duration-200 hover:shadow-lg hover:shadow-indigo-900/20">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-white font-semibold text-base leading-snug line-clamp-2">{note.title}</h3>
        <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap font-medium ${badgeClass}`}>
          {note.subject}
        </span>
      </div>

      <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">{note.content}</p>

      <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-700">
        <span className="text-xs text-slate-500">{note.date}</span>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(note)}
            className="text-xs text-indigo-400 hover:text-indigo-300 px-2 py-1 rounded hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
