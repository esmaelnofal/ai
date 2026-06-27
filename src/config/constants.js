// App Configuration
export const APP_NAME = 'AI Study Assistant'
export const APP_BRAND = 'EduSphere'

// API Configuration
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// UI Configuration
export const MODULES = [
  { id: 'module4', label: 'Module 4', icon: '📘' },
  { id: 'neural', label: 'Neural Networks Fundamentals', icon: '🧠' },
  { id: 'deep', label: 'Introduction to Deep Learning', icon: '🔍' },
  { id: 'perceptron', label: 'Perceptrons', icon: '⚡' },
  { id: 'activation', label: 'Activation Functions', icon: '✨', active: true },
  { id: 'backprop', label: 'Backpropagation', icon: '↩️' },
  { id: 'loss', label: 'Loss Functions', icon: '📊' },
]

// Message Configuration
export const BOT_RESPONSE_DELAY = 1000 // milliseconds
export const DEFAULT_BOT_RESPONSE = 'That\'s a great question! Let me provide you with a detailed explanation about that concept...'

// Color Configuration
export const COLORS = {
  primary: 'blue-600',
  primaryHover: 'blue-700',
  secondary: 'slate-800',
  secondaryHover: 'slate-700',
  background: 'gray-100',
  surface: 'white',
  text: 'gray-900',
  textMuted: 'gray-600',
  border: 'gray-200',
}
