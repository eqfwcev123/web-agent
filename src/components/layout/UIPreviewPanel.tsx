'use client'

import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Eye, Code, Smartphone, Monitor, Tablet } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UIPreviewPanelProps {
  children?: React.ReactNode
  code?: string
}

type ViewMode = 'preview' | 'code'
type DeviceType = 'mobile' | 'tablet' | 'desktop'

export function UIPreviewPanel({ children, code }: UIPreviewPanelProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('preview')
  const [deviceType, setDeviceType] = useState<DeviceType>('desktop')

  const getDeviceClass = () => {
    switch (deviceType) {
      case 'mobile':
        return 'max-w-sm mx-auto'
      case 'tablet':
        return 'max-w-2xl mx-auto'
      case 'desktop':
        return 'w-full'
      default:
        return 'w-full'
    }
  }

  const getDeviceIcon = (device: DeviceType) => {
    switch (device) {
      case 'mobile':
        return <Smartphone className="h-4 w-4" />
      case 'tablet':
        return <Tablet className="h-4 w-4" />
      case 'desktop':
        return <Monitor className="h-4 w-4" />
    }
  }

  return (
    <div className="h-full flex flex-col">
      <CardHeader className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">UI Preview</CardTitle>
          
          <div className="flex items-center gap-2">
            {/* Device Type Selector */}
            <div className="flex items-center gap-1">
              {(['mobile', 'tablet', 'desktop'] as DeviceType[]).map((device) => (
                <Button
                  key={device}
                  variant={deviceType === device ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDeviceType(device)}
                  className="p-2"
                >
                  {getDeviceIcon(device)}
                </Button>
              ))}
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex items-center gap-1 ml-2">
              <Button
                variant={viewMode === 'preview' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('preview')}
                className="flex items-center gap-1"
              >
                <Eye className="h-4 w-4" />
                Preview
              </Button>
              <Button
                variant={viewMode === 'code' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('code')}
                className="flex items-center gap-1"
              >
                <Code className="h-4 w-4" />
                Code
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 p-0">
        {viewMode === 'preview' ? (
          <div className="h-full bg-gray-50 dark:bg-gray-900 p-6 overflow-auto">
            <div className={cn("h-full", getDeviceClass())}>
              {children || (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center text-gray-500 dark:text-gray-400">
                    <div className="text-6xl mb-4">🎨</div>
                    <div className="text-lg font-medium mb-2">No UI Generated Yet</div>
                    <div className="text-sm">
                      Start chatting with the AI agent to create your UI
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="h-full bg-gray-900 text-gray-100 p-4 overflow-auto">
            <pre className="text-sm font-mono whitespace-pre-wrap">
              {code || '// No code generated yet\n// Start chatting with the AI agent to see the generated code here'}
            </pre>
          </div>
        )}
      </CardContent>
    </div>
  )
}
