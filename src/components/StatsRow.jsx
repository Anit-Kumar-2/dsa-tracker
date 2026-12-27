function getStats(list){
    const total = list.length;
    const solved = list.filter((p) => p.status === 'Solved').length;
    const percent = total===0? 0 : Math.round((solved/total) * 100);
    return { solved, total, percent};
}

function StatsRow({problems}){
    const overall = getStats(problems);
    const easy = getStats(problems.filter((p) => p.difficulty === "Easy"));
    const medium = getStats(problems.filter((p) => p.difficulty === "Medium"));
    const hard = getStats(problems.filter((p) => p.difficulty === "Hard"));


    return(
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#131926] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                <p className="text-2xs text-slate-500 dark:text-slate-400">Overall Progress</p>

                <div className="flex items-baseline gap-2 mt-1.5">
                    <span className="text-2xl font-bold">{overall.solved} / {overall.total}</span>
                    <span className="text-sm font-medium text-sky-500 dark:text-sky-400">({overall.percent}%)</span>
                </div>

                <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mt-3 overflow-hidden">
                    <div style={{width: `${overall.percent}%`}} className="h-full bg-sky-500 rounded-full transition-all duration-300">

                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-[#131926] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                <p className="text-2xs text-slate-500 dark:text-slate-400">Easy</p>
                <p className="text-2xl font-bold text-emerald-500 dark:text-emerald-400 mt-1.5">{easy.solved} / {easy.total}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400/80 mt-2"> {easy.percent}% completed</p>
            </div>

            <div className="bg-white dark:bg-[#131926] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                <p className="text-2xs text-slate-500 dark:text-slate-400">Medium</p>
                <p className="text-2xl font-bold text-amber-500 dark:text-amber-400 mt-1.5">{medium.solved} / {medium.total}</p>
                <p className="text-xs text-amber-600 dark:text-amber-400/80 mt-2"> {medium.percent}% completed</p>
            </div>

            <div className="bg-white dark:bg-[#131926] border border-slate-200 dark:border-slate-800 rounded-xl p-4">
                <p className="text-2xs text-slate-500 dark:text-slate-400">Hard</p>
                <p className="text-2xl font-bold text-rose-500 dark:text-rose-400 mt-1.5">{hard.solved} / {hard.total}</p>
                <p className="text-xs text-rose-600 dark:text-rose-400/80 mt-2"> {hard.percent}% completed</p>
            </div>
        </div>
    )
}

export default StatsRow;