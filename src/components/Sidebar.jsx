import { Search } from 'lucide-react'

export default function Sidebar({ modules, selectedModule, onSelectModule }) {
  return (
    <div className="w-64 bg-slate-800 text-white flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-lg font-bold mb-4">AI Study Assistant</h1>
        <p className="text-sm text-slate-400 mb-4">EduSphere</p>
        <div className="bg-slate-700 rounded-lg px-3 py-2 flex items-center gap-2">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search courses..."
            className="bg-transparent outline-none text-sm w-full text-white placeholder-slate-400"
          />
        </div>
      </div>

      {/* Learning Paths */}
      <div className="px-4 py-3 text-xs uppercase text-slate-400 font-semibold">
        Learning Paths
      </div>

      {/* Modules List */}
      <div className="flex-1 overflow-y-auto px-2">
        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => onSelectModule(module.id)}
            className={`w-full text-left px-4 py-3 rounded-lg mb-2 text-sm transition-colors ${
              module.active
                ? 'bg-blue-600 text-white font-medium'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <span>{module.icon}</span>
              <span>{module.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Upgrade Button */}
      <div className="p-4 border-t border-slate-700">
        <button className="w-full bg-white text-slate-800 font-semibold py-2 rounded-lg hover:bg-slate-100 transition-colors">
          Upgrade Plan
        </button>
      </div>
    </div>
  )
}
