import { useState } from "react";
import { X } from "lucide-react";

export default function ProblemModal({editingProblem, onSave, onClose}){
    const [title, setTitle] = useState(editingProblem?.title || "");
    const [url, setUrl] = useState(editingProblem?.url || "");
    const [topic, setTopic] = useState(editingProblem?.topic || "");
    const [difficulty, setdifficulty] = useState(editingProblem?.difficulty || "Easy");
    const [status, setStatus] = useState(editingProblem?.status || "Todo");
    const [notes, setNotes] = useState(editingProblem?.notes || "");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!title.trim() || !topic.trim()) return;

        onSave({
            title: title.trim(),
            url: url.trim(),
            topic: topic.trim(),
            difficulty,
            status,
            notes: notes.trim()
        })
    }


    return (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">
                        {editingProblem ? "Edit Problem" : "Add Problem"}
                    </h2>

                    <button onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer">
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <div>
                        <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Problem Title *</label>
                        <input type="text"
                            required value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Two Sum"
                            className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Problem URL</label>
                        <input type="url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://leetcode.com/problems/..."
                            className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Topic *</label>
                        <input type="text"
                            required value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="e.g. Arrays, DP, Graphs"
                            className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Difficulty</label>
                            <select value={difficulty}
                                onChange={(e) => setdifficulty(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none">
                                    <option value="Easy">Easy</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Hard">Hard</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Status</label>
                            <select value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg text-sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none">
                                    <option value="Todo">Todo</option>
                                    <option value="Revisit">Revisit</option>
                                    <option value="Solved">Solved</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-slate-500 dark:text-slate-400 mb-1">Approach Notes</label>
                        <textarea rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Key idea, time/space complexity..."
                            className="w-full px-3 py-2 rounded-lg text-2sm bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:outline-none"
                        />
                    </div>

                    <div className="flex justify-end gap-2 mt-2">
                        <button type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg text-2sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer">
                                Cancel
                        </button>

                        <button type="submit"
                            className="px-4 py-2 rounded-lg text-2sm font-medium bg-sky-500 hover:bg-sky-600 text-white cursor-pointer">
                                {editingProblem? "Save Changes" : "Add Problem"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}