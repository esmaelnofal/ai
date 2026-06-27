import { BookOpen, BarChart3 } from 'lucide-react'

export default function RightSidebar() {
  return (
    <div className="w-80 space-y-4">
      {/* Recommended for Context */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <BookOpen size={18} className="text-blue-600" />
          Recommended for Context
        </h3>
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
          <p className="text-sm font-medium text-gray-900">Clarifying Activation</p>
          <p className="text-xs text-gray-600 mt-1">Continue learning</p>
          <p className="text-xs text-gray-500 mt-2">5 mins</p>
        </div>
      </div>

      {/* Knowledge Check */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <BarChart3 size={18} className="text-blue-600" />
          Knowledge Check
        </h3>
        <p className="text-sm text-gray-600 mb-4">Test your understanding of non-linearity</p>
        <button className="w-full bg-slate-800 text-white py-2 rounded-lg font-medium hover:bg-slate-700 transition-colors">
          Start Quiz
        </button>
      </div>

      {/* Progress Card */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <h3 className="font-semibold text-gray-900 mb-3">Your Progress</h3>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Course completion</span>
            <span className="font-semibold">45%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
          </div>
        </div>
      </div>
    </div>
  )
}
