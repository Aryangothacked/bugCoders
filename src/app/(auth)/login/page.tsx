"use client"

import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Package, Github, Chrome } from 'lucide-react'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error
      
      router.push('/')
      router.refresh()
      toast.success('Successfully logged in')
    } catch (error: any) {
      toast.error(error.message || 'Error logging in')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-[400px] space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/20 flex items-center justify-center mb-6 rotate-3">
            <Package className="w-10 h-10 text-white -rotate-3" />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight font-outfit">Welcome Back</h1>
          <p className="text-slate-500 mt-2">Sign in to your CoreInventory account</p>
        </div>

        <Card className="border-slate-200/60 shadow-2xl shadow-slate-200/50 overflow-hidden">
          <CardHeader className="space-y-1 bg-slate-50/50 border-b border-slate-100 p-8">
            <CardTitle className="text-xl font-bold">Login</CardTitle>
            <CardDescription>Enter your email and password to access the portal</CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="m@example.com" 
                  className="bg-slate-50 border-slate-200 focus:bg-white" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-xs text-blue-600 hover:underline font-semibold">Forgot password?</Link>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  className="bg-slate-50 border-slate-200 focus:bg-white" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button 
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 font-bold h-11 transition-all"
              >
                {loading ? 'Logging in...' : 'Sign In'}
              </Button>
            </form>
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-200"></span>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-400 font-bold tracking-widest">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="gap-2 font-semibold">
                <Github className="w-4 h-4" /> Github
              </Button>
              <Button variant="outline" className="gap-2 font-semibold">
                <Chrome className="w-4 h-4" /> Google
              </Button>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-slate-500">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-blue-600 hover:underline font-bold">Sign up for free</Link>
        </p>
      </div>
    </div>
  )
}
