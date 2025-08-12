'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function DemoComponents() {
  return (
    <div className="space-y-6 p-6 max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Sample Login Form</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input type="email" placeholder="Enter your email" className="mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium">Password</label>
            <Input type="password" placeholder="Enter your password" className="mt-1" />
          </div>
          <Button className="w-full">Sign In</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sample Dashboard Card</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900">Users</h3>
              <p className="text-2xl font-bold text-blue-600">1,234</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-900">Revenue</h3>
              <p className="text-2xl font-bold text-green-600">$5,678</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
