import { useState, useEffect, useRef } from 'react'
import { Send, Bell, User, Search, MessageCircle, BookOpen, CheckCircle, Menu, Moon, Sun, Settings, LogOut, Home, Users, Calendar, Library } from 'lucide-react'
import { useTheme } from './context/ThemeContext'

function App() {
  const { isDark, toggleTheme } = useTheme()
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Welcome back! You're learning about Activation Functions in Neural Networks. Would you like me to explain what they are, or do you have a specific question in mind?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])

  const [selectedModule, setSelectedModule] = useState('neural-networks')
  const [selectedTopic, setSelectedTopic] = useState('activation-functions')
  const [userInput, setUserInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true)
  const messagesEndRef = useRef(null)

  const modules = [
    {
      id: 'neural-networks',
      title: 'Module 4',
      subtitle: 'Neural Networks Fundamentals',
      topics: [
        { id: 'intro-deep-learning', label: 'Introduction to Deep Learning', icon: '📚' },
        { id: 'perceptrons', label: 'Perceptrons', icon: '🔗' },
        { id: 'activation-functions', label: 'Activation Functions', icon: '⚡', active: true },
        { id: 'backpropagation', label: 'Backpropagation', icon: '↩️' },
        { id: 'loss-functions', label: 'Loss Functions', icon: '📊' },
      ]
    }
  ]

  const contextResources = [
    {
      title: 'Visualizing Activation Functions',
      icon: '📈',
      type: 'Interactive',
      duration: '5 mins'
    },
    {
      title: 'Cheatsheet: ReLU vs Sigmoid vs Tanh',
      icon: '📄',
      type: 'PDF',
      duration: ''
    }
  ]

  const rightNavItems = [
    { id: 1, icon: <Home size={20} />, label: 'Home', active: false },
    { id: 2, icon: <Library size={20} />, label: 'Library', active: false },
    { id: 3, icon: <Calendar size={20} />, label: 'Schedule', active: false },
    { id: 4, icon: <Users size={20} />, label: 'Community', active: false },
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!userInput.trim()) return

    setIsLoading(true)
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      text: userInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, userMessage])
    setUserInput('')

    // Simulate AI response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        text: "Great question! The short answer is: **Without non-linear activation functions, a neural network is just a linear regression model**, no matter how many layers it has.\n\nIf we only use linear layers, the output is just a linear transformation of the input.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, botMessage])
      setIsLoading(false)
    }, 1500)
  }

  const currentModule = modules.find(m => m.id === selectedModule)
  const currentTopic = currentModule?.topics.find(t => t.id === selectedTopic)

  return (
    <div className={`flex h-screen ${isDark ? 'bg-slate-950' : 'bg-white'}`}>
      {/* LEFT SIDEBAR NAVBAR */}
      <div className={`${leftSidebarOpen ? 'w-72' : 'w-20'} transition-all duration-300 ${isDark ? 'bg-gradient-to-b from-slate-900 to-slate-800' : 'bg-gradient-to-b from-gray-100 to-gray-50'} ${isDark ? 'border-slate-700' : 'border-gray-200'} border-r flex flex-col overflow-hidden`}>
        {/* Header */}
        <div className={`p-6 ${isDark ? 'border-slate-700' : 'border-gray-200'} border-b`}>
          <div className="flex items-start justify-between mb-4">
            <div className={leftSidebarOpen ? '' : 'hidden'}>
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>EduSphere</h1>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Enterprise Learning</p>
            </div>
            <BookOpen size={24} className="text-blue-500" />
          </div>
        </div>

        {/* Navigation Items */}
        <div className={`flex-1 overflow-y-auto px-4 py-6 space-y-4`}>
          {/* AI Tutor Nav */}
          <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${selectedModule === 'neural-networks' ? 'bg-blue-500 text-white' : isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-200'}`}>
            <MessageCircle size={20} />
            {leftSidebarOpen && <span className="text-sm font-medium">AI Tutor</span>}
          </button>

          {/* Modules */}
          {modules.map(module => (
            <div key={module.id}>
              {leftSidebarOpen && (
                <>
                  <div className={`text-xs font-semibold uppercase mb-2 ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>{module.title}</div>
                  <h3 className={`text-sm font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{module.subtitle}</h3>
                </>
              )}

              <div className="space-y-1">
                {module.topics.map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg transition-all duration-200 text-sm flex items-center gap-2 ${
                      selectedTopic === topic.id
                        ? 'bg-blue-500 text-white font-medium'
                        : isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-200'
                    }`}
                    title={leftSidebarOpen ? '' : topic.label}
                  >
                    <span className="text-base">{topic.icon}</span>
                    {leftSidebarOpen && <span>{topic.label}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className={`p-4 ${isDark ? 'border-slate-700' : 'border-gray-200'} border-t space-y-2`}>
          <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 rounded-lg hover:shadow-lg transition-all text-sm font-medium">
            {leftSidebarOpen ? 'Upgrade Plan' : '+'}
          </button>

          {leftSidebarOpen && (
            <>
              <button className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-sm ${isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-200'}`}>
                <Settings size={18} />
                <span>Settings</span>
              </button>
              <button className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-sm ${isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-200'}`}>
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* CENTER CONTENT */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <div className={`${isDark ? 'border-slate-700 bg-slate-900' : 'border-gray-200 bg-white'} border-b px-8 py-4 flex items-center justify-between`}>
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
              className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}
            >
              <Menu size={20} className={isDark ? 'text-slate-300' : 'text-gray-700'} />
            </button>

            <div className={`relative w-80`}>
              <Search size={18} className={`absolute left-3 top-2.5 ${isDark ? 'text-slate-500' : 'text-gray-400'}`} />
              <input
                type="text"
                placeholder="Search resources..."
                className={`w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors ${
                  isDark
                    ? 'border-slate-700 bg-slate-800 text-white placeholder-slate-500'
                    : 'border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400'
                }`}
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-colors ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'hover:bg-gray-100'}`}
            >
              {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className={isDark ? 'text-slate-300' : 'text-gray-700'} />}
            </button>

            <button className={`relative p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
              <Bell size={20} className={isDark ? 'text-slate-300' : 'text-gray-700'} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <button className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm hover:shadow-md transition-all">
              E
            </button>
          </div>
        </div>

        {/* Dotted divider */}
        <div className={`border-t border-dashed px-8 ${isDark ? 'border-slate-700' : 'border-gray-200'}`}></div>

        {/* Content Area with Chat */}
        <div className="flex-1 flex overflow-hidden">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Chat Header */}
            <div className={`border-b ${isDark ? 'border-slate-700 bg-slate-900' : 'border-gray-200 bg-white'} px-8 py-4 flex items-center gap-3`}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                ET
              </div>
              <div className="flex-1">
                <h2 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>EduSphere AI Tutor</h2>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>● Online & Ready to help</p>
              </div>
              <button className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-800' : 'hover:bg-gray-100'}`}>
                <MessageCircle size={20} className={isDark ? 'text-slate-300' : 'text-gray-600'} />
              </button>
            </div>

            {/* Messages */}
            <div className={`flex-1 overflow-y-auto p-8 space-y-4 ${isDark ? 'bg-slate-900' : 'bg-white'}`}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.type === 'bot' && (
                    <div className="flex gap-3 max-w-2xl">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                        E
                      </div>
                      <div className={`rounded-2xl p-4 text-sm ${isDark ? 'bg-slate-800 text-slate-100' : 'bg-gray-100 text-gray-800'}`}>
                        <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      </div>
                    </div>
                  )}
                  {msg.type === 'user' && (
                    <div className="max-w-2xl">
                      <div className="bg-blue-600 text-white rounded-2xl p-4 text-sm">
                        {msg.text}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 max-w-2xl">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                      E
                    </div>
                    <div className={`rounded-2xl p-4 ${isDark ? 'bg-slate-800' : 'bg-gray-100'}`}>
                      <div className="flex gap-2">
                        <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-slate-500' : 'bg-gray-400'}`}></div>
                        <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-slate-500' : 'bg-gray-400'}`} style={{ animationDelay: '0.1s' }}></div>
                        <div className={`w-2 h-2 rounded-full animate-bounce ${isDark ? 'bg-slate-500' : 'bg-gray-400'}`} style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className={`border-t ${isDark ? 'border-slate-700 bg-slate-900' : 'border-gray-200 bg-white'} p-8`}>
              <div className="flex gap-3 mb-3">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a question or type '/' for commands..."
                  className={`flex-1 px-4 py-3 rounded-full outline-none text-sm transition-all ${
                    isDark
                      ? 'bg-slate-800 text-white placeholder-slate-500 focus:bg-slate-700 focus:ring-2 focus:ring-blue-500'
                      : 'bg-gray-100 text-gray-900 placeholder-gray-500 focus:bg-white focus:ring-2 focus:ring-blue-500'
                  }`}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !userInput.trim()}
                  className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
              <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                Suggested: <span className="text-blue-600 hover:underline cursor-pointer">What is ReLU?</span> • <span className="text-blue-600 hover:underline cursor-pointer">Show Python example</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR NAVBAR */}
          <div className={`${rightSidebarOpen ? 'w-72' : 'w-20'} transition-all duration-300 ${isDark ? 'bg-gradient-to-b from-slate-900 to-slate-800' : 'bg-gradient-to-b from-gray-100 to-gray-50'} ${isDark ? 'border-slate-700' : 'border-gray-200'} border-l overflow-y-auto flex flex-col`}>
            {/* Header */}
            <div className={`p-6 ${isDark ? 'border-slate-700' : 'border-gray-200'} border-b flex items-center justify-between`}>
              {rightSidebarOpen && (
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Resources</h3>
              )}
              <button
                onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
                className={`p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-slate-700' : 'hover:bg-gray-200'}`}
              >
                <Menu size={18} className={isDark ? 'text-slate-300' : 'text-gray-700'} />
              </button>
            </div>

            {/* Navigation Items */}
            <div className={`flex-1 overflow-y-auto px-4 py-6 space-y-3`}>
              {/* Recommended for Context */}
              {rightSidebarOpen && (
                <>
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-lg">📌</span>
                      <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Recommended</h3>
                    </div>
                    <div className="space-y-2">
                      {contextResources.map((resource, idx) => (
                        <div key={idx} className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                          isDark
                            ? 'bg-slate-700 border-slate-600 hover:bg-slate-600'
                            : 'bg-white border-gray-200 hover:bg-gray-50'
                        }`}>
                          <div className="flex items-start gap-3">
                            <span className="text-lg">{resource.icon}</span>
                            <div className="flex-1">
                              <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{resource.title}</p>
                              <div className="flex justify-between items-center mt-1">
                                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>{resource.type}</p>
                                {resource.duration && <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>⏱️ {resource.duration}</p>}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Knowledge Check */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle size={18} className="text-blue-600" />
                      <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Knowledge Check</h3>
                    </div>
                    <p className={`text-xs mb-3 ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>Test your understanding</p>
                    <button className={`w-full py-2 px-4 rounded-lg transition-colors text-sm font-medium ${
                      isDark
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}>
                      Start Quiz
                    </button>
                  </div>
                </>
              )}

              {/* Icon-only navigation when collapsed */}
              {!rightSidebarOpen && (
                <div className="space-y-4">
                  {rightNavItems.map(item => (
                    <button
                      key={item.id}
                      className={`w-full flex justify-center p-3 rounded-lg transition-colors ${
                        item.active
                          ? 'bg-blue-500 text-white'
                          : isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-200'
                      }`}
                      title={item.label}
                    >
                      {item.icon}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {rightSidebarOpen && (
              <div className={`p-4 ${isDark ? 'border-slate-700' : 'border-gray-200'} border-t space-y-2`}>
                <button className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-sm ${isDark ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-700 hover:bg-gray-200'}`}>
                  <User size={18} />
                  <span>Profile</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
