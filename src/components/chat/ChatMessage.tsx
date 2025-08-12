'use client'

import React from 'react'
import { ChatMessage as ChatMessageType } from '@/types'
import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/card'

interface ChatMessageProps {
  message: ChatMessageType
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={cn(
        "flex w-full mb-4",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-lg px-4 py-2",
          isUser
            ? "bg-blue-600 text-white ml-4"
            : "bg-gray-100 text-gray-900 mr-4 dark:bg-gray-800 dark:text-gray-100"
        )}
      >
        <div className="text-sm font-medium mb-1">
          {isUser ? "You" : "AI Agent"}
        </div>
        <div className="text-sm whitespace-pre-wrap">
          {message.content}
        </div>
        <div className="text-xs opacity-70 mt-2">
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  )
}
