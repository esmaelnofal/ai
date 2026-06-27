import { useState, useCallback } from 'react'

const initialMessages = [
  {
    id: 1,
    type: 'bot',
    text: "Welcome back! You're currently learning about Activation Functions in Neural Networks. What would you like me to explain?",
    timestamp: '2:30 PM'
  },
  {
    id: 2,
    type: 'user',
    text: "Can you explain why we need activation functions? Why can't we just use linear layers?",
    timestamp: '2:31 PM'
  },
  {
    id: 3,
    type: 'bot',
    text: "Great question! The short answer is: Without non-linear activation functions, a neural network is just a linear regression model, no matter how many layers it has.",
    timestamp: '2:32 PM'
  },
  {
    id: 4,
    type: 'user',
    text: "Can you explain why we need activation functions? Why can't we just use linear layers?",
    timestamp: '2:32 PM'
  }
]

export function useMessages() {
  const [messages, setMessages] = useState(initialMessages)
  const [inputValue, setInputValue] = useState('')

  const addMessage = useCallback((text) => {
    const newMessage = {
      id: messages.length + 1,
      type: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, newMessage])
    return newMessage.id
  }, [messages.length])

  const addBotResponse = useCallback((text) => {
    const newMessage = {
      id: messages.length + 1,
      type: 'bot',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setMessages(prev => [...prev, newMessage])
  }, [messages.length])

  const handleSendMessage = useCallback((e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      addMessage(inputValue)
      setInputValue('')

      // Simulate bot response
      setTimeout(() => {
        addBotResponse('That\'s a great question! Let me provide you with a detailed explanation about that concept...')
      }, 1000)
    }
  }, [inputValue, addMessage, addBotResponse])

  return {
    messages,
    inputValue,
    setInputValue,
    handleSendMessage,
    addMessage,
    addBotResponse
  }
}
