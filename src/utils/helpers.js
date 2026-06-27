// Format timestamp to readable time
export const formatTime = (date = new Date()) => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

// Format date to readable format
export const formatDate = (date = new Date()) => {
  return date.toLocaleDateString([], { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  })
}

// Truncate text to specified length
export const truncateText = (text, length = 50) => {
  if (text.length <= length) return text
  return text.slice(0, length) + '...'
}

// Debounce function for input handlers
export const debounce = (func, delay = 300) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

// Throttle function
export const throttle = (func, limit = 1000) => {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Check if string is empty
export const isEmpty = (str) => {
  return !str || str.trim().length === 0
}

// Capitalize first letter
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Generate random ID
export const generateId = () => {
  return Math.random().toString(36).substr(2, 9)
}
