import { Search } from "lucide-react";

export default function FilterBar({
    search,
    onSearchChange,
    topicFilter,
    onTopicChange,
    topics,
    difficultyFilter,
    onDifficultyChange,
    statusFilter,
    onStatusChange,
    onResetFilters,
    hasActiveFilters
}){
    const statuses = ["All","Todo","Revisit","Solved"];

    return(
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2 px-3 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700">
                    <Search size={18} className="text-slate-400" />
                    <input type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search problems or notes..."
                        className="flex-1 rounded-lg text-2sm bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-sky-500"
                    />
                </div>    

                <select value={topicFilter}
                    onChange={(e) => onTopicChange(e.target.value)}
                    className="px-3 py-2 rounded-lg text-2sm bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-sky-500">
                    {topics.map((topic) => (
                        <option key={topic} value={topic}> {topic === "All" ? "All Topics" : topic} </option>
                    ))}
                </select>

                <select value={difficultyFilter}
                    onChange={(e) => onDifficultyChange(e.target.value)}
                    className="px-3 py-2 rounded-lg text-2sm bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-sky-500">
                    <option value="All">All Difficulty</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                    {statuses.map((status) => {
                        const isActive = statusFilter === status;

                        return(
                            <button key={status}
                                onClick={() => onStatusChange(status)}
                                className={`px-3 py-1 rounded-full text-2xs font-medium cursor-pointer transition-colors ${isActive ? "bg-sky-500 text-white" : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"}`}>
                                    {status}
                            </button>
                        )
                    })}
                </div>

                {hasActiveFilters && (
                    <button onClick={onResetFilters}
                        className="text-2xs text-sky-600 dark:text-sky-400 hover:underline cursor-pointer">
                        Reset filters
                    </button>
                )}
            </div>
        </div>
    )
}