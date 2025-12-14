'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, HelpCircle, Package, CreditCard, Search, Sparkles } from 'lucide-react'

interface Message {
  id: string
  text: string
  sender: 'bot' | 'user'
  timestamp: Date
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your SPECXY assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState('')
  
  const quickActions = [
    { id: 'track', label: 'Track Order', icon: Package },
    { id: 'payment', label: 'Payment Help', icon: CreditCard },
    { id: 'product', label: 'Find Product', icon: Search },
    { id: 'help', label: 'General Help', icon: HelpCircle },
  ]
  
  const handleSend = () => {
    if (!inputValue.trim()) return
    
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    }
    
    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    
    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Thank you for your message! Our support team will get back to you shortly. In the meantime, feel free to browse our FAQ or use the quick actions below.",
        sender: 'bot',
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
    }, 1000)
  }
  
  const handleQuickAction = (actionId: string) => {
    const actionMessages: Record<string, string> = {
      track: "I can help you track your order. Please provide your order number.",
      payment: "I can assist with payment questions. What would you like to know?",
      product: "I can help you find the perfect frames. What are you looking for?",
      help: "I'm here to help! What do you need assistance with?",
    }
    
    const botMessage: Message = {
      id: Date.now().toString(),
      text: actionMessages[actionId] || "How can I help you?",
      sender: 'bot',
      timestamp: new Date(),
    }
    
    setMessages((prev) => [...prev, botMessage])
  }
  
  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-secondary text-accent rounded-full shadow-xl flex items-center justify-center hover:bg-blue-600 transition-colors duration-300 group"
      >
        <MessageCircle className="w-7 h-7" />
        {!isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-highlight rounded-full border-2 border-accent"
          />
        )}
      </motion.button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-28 right-6 z-40 w-96 h-[600px] bg-accent rounded-xl shadow-2xl border-2 border-ui-grey flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-secondary to-highlight text-accent p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold">SPECXY Support</h3>
                  <p className="text-xs opacity-90">Online now</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-accent/20 rounded transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Quick Actions */}
            <div className="p-4 bg-ui-grey-light border-b-2 border-ui-grey">
              <p className="text-xs font-semibold text-primary/70 mb-2">Quick Actions:</p>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <button
                      key={action.id}
                      onClick={() => handleQuickAction(action.id)}
                      className="flex items-center gap-2 px-3 py-2 bg-accent rounded-lg hover:bg-ui-grey-light transition-colors duration-200 text-sm text-primary"
                    >
                      <Icon className="w-4 h-4" />
                      <span>{action.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            
            {/* Messages */}
            <div className="flex-grow p-4 overflow-y-auto bg-ui-grey-light space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-secondary text-accent'
                        : 'bg-accent text-primary border-2 border-ui-grey'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Input */}
            <div className="p-4 border-t-2 border-ui-grey bg-accent">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSend()
                    }
                  }}
                  placeholder="Type your message..."
                  className="flex-grow px-4 py-2 border-2 border-ui-grey rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                />
                <button
                  onClick={handleSend}
                  className="p-2 bg-secondary text-accent rounded-lg hover:bg-blue-600 transition-colors duration-200"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-primary/50 mt-2 text-center">
                Powered by SPECXY AI Assistant
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

