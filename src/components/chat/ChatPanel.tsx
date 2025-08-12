'use client'

import React, { useRef, useEffect } from 'react'
import { ChatMessage as ChatMessageType } from '@/types'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { CardHeader, CardTitle, CardContent } from '@/components/ui/card'

interface ChatPanelProps {
  messages: ChatMessageType[]
  onSendMessage: (message: string) => void
  isLoading?: boolean
}

export function ChatPanel({ messages, onSendMessage, isLoading = false }: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="h-full flex flex-col">
      <CardHeader className="border-b border-gray-200 dark:border-gray-700">
        <CardTitle className="text-lg">AI UI Agent</CardTitle>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Describe the UI you want to create and I&apos;ll build it for you
        </p>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <div className="text-center">
              <div className="text-lg font-medium mb-2">Welcome to AI UI Builder</div>
              <div className="text-sm">Start by describing the UI component you&apos;d like to create</div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-2 mr-4">
                  <div className="text-sm font-medium mb-1">AI Agent</div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </CardContent>
      
      <ChatInput onSendMessage={onSendMessage} disabled={isLoading} />
    </div>
  )
}
