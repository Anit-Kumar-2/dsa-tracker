import { Trash2, Pencil } from "lucide-react";

const STATUS_STYLES = {
    Todo: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800/80 dark:text-slate-400 dark:border-slate-700",
    Revisit: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30",
    Solved: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30"
}

const DIFFICULTY_STYLES = {
  Easy: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30",
  Medium: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30",
  Hard: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-400 dark:border-rose-500/30",
};

export default function ProblemTable({problems, onCycleStatus, onEdit, onDelete}){
    if(problems.length === 0){
        return(
            <div className="bg-white dark:bg-[#131926] border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                No problem match your current filters.
            </div>
        )
    }

    return(
        <div className="bg-white dark:bg-[#131926] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 text-2.5xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-[#182032]">
                            <th className="py-3 px-4">Status</th>
                            <th className="py-3 px-4">Problem</th>
                            <th className="py-3 px-4">Topic</th>
                            <th className="py-3 px-4">Difficulty</th>
                            <th className="py-3 px-4">Notes</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800/80 text-2sm">
                        {problems.map((problem) => (
                            <tr key={problem.id} className="hover:bg-slate-50 dark:hover:bg-[#182032]/60 transition-colors">
                                <td className="py-2.5 px-4 whitespace-nowrap">
                                    <button onClick={() => onCycleStatus(problem.id)} 
                                        title="Click to change status"
                                        className={`px-2.5 py-0.5 rounded-full text-2xs font-medium cursor-pointer transition-colors ${STATUS_STYLES[problem.status]}`}>
                                            {problem.status}
                                    </button> 
                                </td>

                                <td className="py-2.5 px-4 font-medium whitespace-nowrap ">
                                    <a href={problem.url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="hover:text-sky-500 dark:hover:text-sky-400 transition-colors">
                                            {problem.title} ⬈
                                    </a>
                                </td>

                                <td className="py-2.5 px-4 whitespace-nowrap">
                                    <span className="px-2.5 py-0.5 rounded-md text-2xs bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 dark:border-slate-700/80 border-slate-200">
                                        {problem.topic}
                                    </span>
                                </td>

                                <td className="py-2.5 px-4 font-medium whitespace-nowrap">
                                    <span className={`px-2.5 py-0.5 rounded-full text-2xs font-medium border ${DIFFICULTY_STYLES[problem.difficulty]}`}>
                                        {problem.difficulty}
                                    </span>
                                </td>

                                <td title={problem.notes} className="py-2.5 px-4 text-slate-500 dark:text-slate-400 max-w-lg truncate">
                                    {problem.notes || "—"}
                                </td>

                                <td className="py-2.5 px-4 text-right whitespace-nowrap">
                                    <button onClick={() => onEdit(problem)}
                                        title="Edit problem"
                                        className="mr-3 text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 cursor-pointer">
                                        <Pencil size={18} />
                                    </button>

                                    <button onClick={() => onDelete(problem.id)}
                                        title="Delete problem"
                                        className="text-xs text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 cursor-pointer">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 text-1.4xs text-slate-500 dark:text-slate-400">
                Showing {problems.length} {problems.length===1 ? "problem" : "problems"}
            </div>
        </div>
    )
}