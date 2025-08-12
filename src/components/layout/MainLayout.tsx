'use client'

import React, { useState } from 'react'
import { ChatPanel } from '@/components/chat/ChatPanel'
import { UIPreviewPanel } from '@/components/layout/UIPreviewPanel'
import { AppHeader } from '@/components/layout/AppHeader'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChatMessage } from '@/types'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function MainLayout() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      content: `Welcome to AI UI Agent! 🎨

I'm here to help you create beautiful user interfaces. Just describe what you want to build and I'll generate the code and preview for you.

Try asking me to create:
• A login form
• A dashboard with stats
• A navigation bar
• A pricing table
• Any other UI component you need!

What would you like to build today?`,
      role: 'assistant',
      timestamp: new Date(),
    }
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(true)
  const [generatedCode, setGeneratedCode] = useState<string>('')
  const [previewComponent, setPreviewComponent] = useState<React.ReactNode>(null)

  const handleSendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    // Simulate AI response (replace with actual AI integration later)
    setTimeout(() => {
      const lowerContent = content.toLowerCase()
      let responseMessage = ''
      
      if (lowerContent.includes('login') || lowerContent.includes('form')) {
        responseMessage = `Perfect! I'll create a modern login form for you with email and password fields. This will include:

✅ Clean, accessible form layout
✅ Proper input validation styling
✅ Responsive design
✅ Material Design principles
✅ Dark mode support

The form is now generated and ready for use!`
      } else if (lowerContent.includes('dashboard') || lowerContent.includes('stats')) {
        responseMessage = `Great choice! I've created a comprehensive dashboard with statistics cards showing:

📊 Key metrics display
📈 Growth indicators
🎨 Color-coded data visualization
📱 Responsive grid layout
✨ Clean, modern design

Your dashboard is ready to view!`
      } else {
        responseMessage = `Excellent idea! I've generated a custom component based on your request: "${content}".

🎯 Created with modern design principles
🔧 Fully customizable and extensible
📱 Mobile-responsive layout
🌟 Ready to integrate into your project

The component is now available in the preview panel!`
      }

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: responseMessage,
        role: 'assistant',
        timestamp: new Date(),
      }

      // Generate sample code based on the request
      const sampleCode = generateSampleCode(content)
      setGeneratedCode(sampleCode)
      
      // Generate sample component
      const sampleComponent = generateSampleComponent(content)
      setPreviewComponent(sampleComponent)

      setMessages(prev => [...prev, aiMessage])
      setIsLoading(false)
    }, 1500)
  }

  const generateSampleCode = (request: string): string => {
    const lowerRequest = request.toLowerCase()
    
    if (lowerRequest.includes('login') || lowerRequest.includes('form')) {
      return `// Generated login form component
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium">Email</label>
          <Input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email" 
            className="mt-1" 
          />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <Input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password" 
            className="mt-1" 
          />
        </div>
        <Button className="w-full">Sign In</Button>
      </CardContent>
    </Card>
  );
}`
    } else if (lowerRequest.includes('dashboard') || lowerRequest.includes('stats')) {
      return `// Generated dashboard component
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function Dashboard() {
  const stats = [
    { title: 'Total Users', value: '2,350', change: '+12%' },
    { title: 'Revenue', value: '$45,231', change: '+8%' },
    { title: 'Orders', value: '1,234', change: '+23%' },
    { title: 'Growth', value: '12.5%', change: '+2%' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {stat.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-green-600">{stat.change}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}`
    } else {
      return `// Generated component for: ${request}
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function GeneratedComponent() {
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Custom Component</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This component was generated based on: "{request}"</p>
        <Button className="mt-4">Interact</Button>
      </CardContent>
    </Card>
  );
}`
    }
  }

  const generateSampleComponent = (request: string): React.ReactNode => {
    const lowerRequest = request.toLowerCase()
    
    if (lowerRequest.includes('login') || lowerRequest.includes('form')) {
      return (
        <Card className="w-full max-w-md mx-auto">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Sign In</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                <Input type="email" placeholder="Enter your email" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                <Input type="password" placeholder="Enter your password" className="mt-1" />
              </div>
              <Button className="w-full">Sign In</Button>
              <div className="text-center">
                <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
              </div>
            </div>
          </div>
        </Card>
      )
    } else if (lowerRequest.includes('dashboard') || lowerRequest.includes('stats')) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          <Card>
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Users</h3>
              <div className="text-2xl font-bold text-blue-600">2,350</div>
              <div className="text-sm text-green-600">+12% from last month</div>
            </div>
          </Card>
          <Card>
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Revenue</h3>
              <div className="text-2xl font-bold text-green-600">$45,231</div>
              <div className="text-sm text-green-600">+8% from last month</div>
            </div>
          </Card>
          <Card>
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Orders</h3>
              <div className="text-2xl font-bold text-purple-600">1,234</div>
              <div className="text-sm text-green-600">+23% from last month</div>
            </div>
          </Card>
          <Card>
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Growth Rate</h3>
              <div className="text-2xl font-bold text-orange-600">12.5%</div>
              <div className="text-sm text-green-600">+2% from last month</div>
            </div>
          </Card>
        </div>
      )
    } else {
      return (
        <Card className="w-full max-w-md mx-auto">
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-2">Custom Component</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Generated based on: &quot;{request}&quot;
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
              This is a demonstration of dynamic component generation. 
              The AI will create more sophisticated components based on your specific requirements.
            </p>
            <Button>Try Interaction</Button>
          </div>
        </Card>
      )
    }
  }

  return (
    <div className="h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* App Header */}
      <AppHeader />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Mobile Chat Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="fixed top-20 left-4 z-50 lg:hidden"
          onClick={() => setIsChatOpen(!isChatOpen)}
        >
          {isChatOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        {/* Chat Panel */}
        <div
          className={cn(
            "w-full lg:w-1/3 xl:w-1/4 flex-shrink-0 transition-transform duration-300 ease-in-out",
            "lg:translate-x-0 lg:relative lg:z-auto",
            isChatOpen
              ? "translate-x-0 fixed inset-y-0 left-0 z-40 top-16"
              : "-translate-x-full fixed inset-y-0 left-0 z-40 top-16"
          )}
        >
          <Card className="h-full rounded-none lg:rounded-r-lg border-0 lg:border-r lg:border-t lg:border-b">
            <ChatPanel
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
            />
          </Card>
        </div>

        {/* Overlay for mobile */}
        {isChatOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden top-16"
            onClick={() => setIsChatOpen(false)}
          />
        )}

        {/* UI Preview Panel */}
        <div className="flex-1 lg:pl-0">
          <Card className="h-full rounded-none lg:rounded-l-lg border-0 lg:border-l lg:border-t lg:border-b">
            <UIPreviewPanel code={generatedCode}>
              {previewComponent}
            </UIPreviewPanel>
          </Card>
        </div>
      </div>
    </div>
  )
}
