import { useState, useEffect } from 'react'
import {starterProblems} from "./data/starterProblems"
import StatsRow from './components/StatsRow'
import FilterBar from './components/FilterBar'
import ProblemTable from './components/ProblemTable'
import { Plus, Download, Upload } from 'lucide-react'
import ProblemModal from './components/ProblemModal'


const NEXT_STATUS = {
  Todo: "Revisit",
  Revisit: "Solved",
  Solved: "Todo"
}

export default function App() {
  const [problems, setProblems ] = useState(() => {
    try{
      const saved = localStorage.getItem("dsa-tracker-problems");
      return saved? JSON.parse(saved) : starterProblems;
    }catch{
      return starterProblems;
    }
  })

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("dsa-tracker-theme") || "dark";
  })


  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("All")
  const [difficultyFilter, setDifficultyFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProblem, setEditingProblem] = useState(null)


  useEffect(() => {
    localStorage.setItem("dsa-tracker-problems", JSON.stringify(problems));
  }, [problems])

  useEffect(() => {
    localStorage.setItem("dsa-tracker-theme",theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme])


  const handleCycleStatus = (id) => {
    setProblems((prev) => prev.map((p) => p.id === id ? {...p,status: NEXT_STATUS[p.status]} : p))
  }
  const handleDelete = (id) => {
    if(!window.confirm("Delete this problem?")) return;
    setProblems((prev) => prev.filter((p) => p.id !== id));
  }

  const handleResetFilter = () => {
    setSearch("");
    setTopicFilter("All");
    setDifficultyFilter("All");
    setStatusFilter("All");
  }

  // last step edit vala
  const handleOpenAdd = () => {
    setEditingProblem(null);
    setIsModalOpen(true);
  }

  const handleOpenEdit = (problem) => {
    setEditingProblem(problem);
    setIsModalOpen(true);
  }

  const handleCloseModal = () => {
    setEditingProblem(null);
    setIsModalOpen(false);
  }

  const handleSaveProblem = (formData) => {
    if(editingProblem){
      setProblems((prev) => prev.map((p) => (p.id===editingProblem.id? {...p,...formData} : p)))
    }else{
      setProblems((prev) => [{id: crypto.randomUUID(), ...formData}, ...prev])
    }
    handleCloseModal();
  }


  // last step for import , export
  const handleExport = () => {
    const data = JSON.stringify(problems,null, 2)
    const blob = new Blob([data], {type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a");
    link.href = url;
    link.download = "dsa-tracker-backup.json"
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = async (e) => {
    const file = e.target.files?.[0]
    if(!file) return;

    try{
      const text = await file.text()
      const imported = JSON.parse(text)
      const isValid = Array.isArray(imported) && imported.every((item) => item && typeof item.title ==="string" && typeof item.topic === "string")

      if(!isValid){
        alert("Invalid backup file. Please upload a valid DSA Tracker JSON file.")
        return
      }

      setProblems(imported)
    }catch{
      alert("Could not read file. Make sure it is valid JSON.")
    }finally{
      e.target.value = ""
    }
  }



  const topics = ["All", ...new Set(problems.map((p) => p.topic))];

  const filteredProblems = problems.filter((p) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = query==="" || p.title.toLowerCase().includes(query) || p.notes.toLowerCase().includes(query);
    const matchesTopic = topicFilter === "All" || p.topic === topicFilter;
    const matchesDifficulty = difficultyFilter === "All" || p.difficulty === difficultyFilter;
    const matchesStatus = statusFilter === "All" || p.status === statusFilter;

    return matchesSearch && matchesTopic && matchesDifficulty && matchesStatus;
  })


  const hasActiveFilters = search.trim() !== "" ||
                          topicFilter !== "All" ||
                          difficultyFilter !== "All" ||
                          statusFilter !== "All";


                          
  return (
    <div className='min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white'>
      <header className='border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4'>
        <div className='max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4'>
          <h1 className='text-xl font-bold text-sky-500 dark:text-sky-400'> DSA Tracker </h1>

          <div className='flex flex-wrap items-center gap-2'>
            <label className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer'>
              <Upload size={15} />
              Import
              <input type='file'
                accept='.json'
                onChange={handleImport}
                className='hidden'
              />
            </label>

            <button onClick={handleExport}
              className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer'
              >
              <Download size={15} />
              Export
            </button>

            <button onClick={handleOpenAdd}
              className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-500 hover:bg-sky-600 text-white cursor-pointer'>
                <Plus size={15} />
                Add Problem
              </button>

            <button onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
              className='px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700'>
              {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
    
        </div>
      </header>

      <main className='max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6'>
        <StatsRow problems={problems} />

        <FilterBar
          search={search}
          onSearchChange={setSearch}
          topicFilter={topicFilter}
          onTopicChange={setTopicFilter}
          topics={topics}
          difficultyFilter={difficultyFilter}
          onDifficultyChange={setDifficultyFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          onResetFilters={handleResetFilter}
          hasActiveFilters={hasActiveFilters}
        />

        <ProblemTable
          problems={filteredProblems}
          onCycleStatus={handleCycleStatus}
          onDelete={handleDelete}
          onEdit={handleOpenEdit}
        />
      </main>

      {isModalOpen && (
        <ProblemModal
           editingProblem={editingProblem}
           onSave={handleSaveProblem}
           onClose={handleCloseModal}
        />
      )}
    </div>
  )
}
