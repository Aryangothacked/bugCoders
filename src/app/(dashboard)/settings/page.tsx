"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Bell, Shield, Palette } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-outfit">Settings</h2>
        <p className="text-slate-500">Manage your account and system preferences.</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-slate-100 p-1 mb-6">
          <TabsTrigger value="profile" className="gap-2 font-semibold"><User className="w-4 h-4"/> Profile</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2 font-semibold"><Bell className="w-4 h-4"/> Notifications</TabsTrigger>
          <TabsTrigger value="security" className="gap-2 font-semibold"><Shield className="w-4 h-4"/> Security</TabsTrigger>
          <TabsTrigger value="appearance" className="gap-2 font-semibold"><Palette className="w-4 h-4"/> Appearance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details and avatar.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6 pb-6 border-b border-slate-100">
                <div className="w-20 h-20 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-2xl font-bold border-2 border-white shadow-md">
                  JD
                </div>
                <Button variant="outline">Change Photo</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input defaultValue="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label>Email Address</Label>
                  <Input defaultValue="john.doe@coreinventory.com" disabled />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input defaultValue="+1 (555) 000-0000" />
                </div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <Input defaultValue="Inventory Manager" disabled />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button className="bg-blue-600 px-8">Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Low Stock Alerts</CardTitle>
              <CardDescription>Configure how you receive inventory notifications.</CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-sm text-slate-500 italic">Notification preferences coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Password</CardTitle>
              <CardDescription>Change your password to keep your account secure.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Current Password</Label>
                <Input type="password" />
              </div>
              <div className="space-y-2">
                <Label>New Password</Label>
                <Input type="password" />
              </div>
              <Button className="bg-slate-900">Update Password</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>Customize the look and feel of your dashboard.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-blue-600 rounded-xl p-4 bg-slate-50 flex items-center justify-between">
                  <span className="font-bold">Light Mode</span>
                  <div className="w-4 h-4 rounded-full bg-blue-600" />
                </div>
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-900 text-white flex items-center justify-between opacity-50 cursor-not-allowed">
                   <span className="font-bold">Dark Mode</span>
                   <span className="text-[10px] uppercase font-bold text-slate-500">Planned</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
