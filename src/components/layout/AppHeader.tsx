'use client'

import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Bot, Sparkles, Code, Palette } from 'lucide-react'

export function AppHeader() {
  return (
    <Card className="w-full rounded-none border-0 border-b">
      <div className="flex items-center justify-between p-4 lg:px-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI UI Agent
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Real-time UI Development Tool
            </p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-2">
          <div className="flex items-center space-x-1 px-3 py-1 bg-blue-50 dark:bg-blue-950 rounded-full">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700 dark:text-blue-300">AI Powered</span>
          </div>
          <div className="flex items-center space-x-1 px-3 py-1 bg-green-50 dark:bg-green-950 rounded-full">
            <Code className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-green-700 dark:text-green-300">Live Code</span>
          </div>
          <div className="flex items-center space-x-1 px-3 py-1 bg-purple-50 dark:bg-purple-950 rounded-full">
            <Palette className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Modern UI</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
