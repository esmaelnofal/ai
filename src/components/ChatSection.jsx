import { Send } from 'lucide-react'

export default function ChatSection({ messages, inputValue, onInputChange, onSendMessage }) {
  return (
    <div className="flex-1 flex flex-col bg-white rounded-lg shadow-sm">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Module 4</h2>
          <p className="text-sm text-gray-600">Neural Networks Fundamentals</p>
        </div>
        <button className="text-gray-600 hover:text-gray-900 text-xl">⋯</button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.type === 'bot' && (
              <div className="flex gap-3 max-w-2xl">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                  E
                </div>
                <div className="bg-gray-100 rounded-lg p-3 text-sm text-gray-800">
                  {msg.text}
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">👍</span>
                    <span className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">👎</span>
                  </div>
                </div>
              </div>
            )}
            {msg.type === 'user' && (
              <div className="max-w-2xl">
                <div className="bg-blue-600 text-white rounded-lg p-3 text-sm">
                  {msg.text}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-200">
        <form onSubmit={onSendMessage} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            placeholder="Ask a question or type '/' for commands..."
            className="flex-1 px-4 py-2 bg-gray-100 rounded-lg outline-none text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Send size={18} />
          </button>
        </form>
        <div className="flex gap-2 mt-3 text-xs text-gray-500">
          <button className="hover:text-gray-700">Suggested</button>
          <button className="hover:text-gray-700">What is ReLU?</button>
          <button className="hover:text-gray-700">Show example</button>
        </div>
      </div>
    </div>
  )
}
