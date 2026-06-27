import { Search, Bell, Settings } from 'lucide-react'

export default function TopBar() {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 relative">
          <Search size={18} className="text-gray-400 absolute left-3" />
          <input
            type="text"
            placeholder="Search resources..."
            className="pl-10 pr-4 py-2 bg-gray-100 rounded-lg outline-none text-sm w-64"
          />
        </div>
        <div className="flex items-center gap-6 ml-4">
          <button className="text-sm text-gray-700 hover:text-gray-900">My Library</button>
          <button className="text-sm text-gray-700 hover:text-gray-900">Schedule</button>
          <button className="text-sm text-gray-700 hover:text-gray-900">Community</button>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
          Join Session
        </button>
        <Bell size={20} className="text-gray-600 cursor-pointer hover:text-gray-900" />
        <Settings size={20} className="text-gray-600 cursor-pointer hover:text-gray-900" />
      </div>
    </div>
  )
}
