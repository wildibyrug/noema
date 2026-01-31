"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Command, Mail, Lock, Eye, EyeOff, Globe, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useAuth, AuthProviderType } from '@/lib/auth/AuthContext'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const { login, status } = useAuth()
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isCaptchaVerified, setCaptchaVerified] = useState(false)
  const [showCookieSettings, setShowCookieSettings] = useState(true)

  const handleSocialLogin = async (provider: AuthProviderType) => {
    await login(provider)
    router.push('/dashboard')
  }

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isCaptchaVerified) return
    // Simulate email login using the AuthContext (defaulting to GOOGLE for simulation)
    await login('GOOGLE')
    router.push('/dashboard')
  }

  return (
    <main className="min-h-screen bg-[#05070a] text-white selection:bg-accent/30 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Nebula Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] bg-accent/5 blur-[120px] rounded-full -z-10" />

      {/* Language / Region Toggle (Top Right) */}
      <div className="absolute top-8 right-8 text-white/40 hover:text-white cursor-pointer transition-colors">
        <Globe className="w-5 h-5" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[420px] flex flex-col items-center"
      >
        {/* Logo Section */}
        <Link href="/" className="mb-12 group flex flex-col items-center">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-2xl mb-4 group-hover:scale-110 transition-transform duration-500">
            <Command className="w-8 h-8 text-black" />
          </div>
          <span className="text-3xl font-display font-bold tracking-[0.2em] text-white">NOEMA</span>
        </Link>

        <h2 className="text-xl font-bold mb-10 tracking-widest uppercase opacity-80">Log In</h2>

        {/* Social Login */}
        <button 
          onClick={() => handleSocialLogin('GOOGLE')}
          className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl flex items-center justify-center gap-4 hover:bg-white/[0.06] hover:border-white/20 transition-all group mb-8"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          <span className="text-xs font-bold uppercase tracking-widest text-white/70 group-hover:text-white transition-colors">Continue with Google</span>
        </button>

        <div className="w-full flex items-center gap-6 mb-8">
          <div className="flex-1 h-[1px] bg-white/5" />
          <span className="text-[10px] uppercase font-bold text-white/30 tracking-widest">or</span>
          <div className="flex-1 h-[1px] bg-white/5" />
        </div>

        {/* Email Form */}
        <form onSubmit={handleEmailLogin} className="w-full space-y-4">
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-accent transition-colors" />
            <input 
              type="email" 
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-14 bg-white/[0.02] border border-white/10 rounded-xl pl-12 pr-4 text-sm focus:outline-none focus:border-accent/40 focus:bg-white/[0.04] transition-all placeholder:text-white/20"
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-accent transition-colors" />
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 bg-white/[0.02] border border-white/10 rounded-xl pl-12 pr-12 text-sm focus:outline-none focus:border-accent/40 focus:bg-white/[0.04] transition-all placeholder:text-white/20"
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* CAPTCHA Simulation */}
          <div 
            onClick={() => setCaptchaVerified(!isCaptchaVerified)}
            className="w-full h-16 bg-[#0c0e12] border border-white/5 rounded-xl flex items-center justify-between px-6 cursor-pointer hover:bg-white/[0.02] transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-6 h-6 rounded border transition-all flex items-center justify-center",
                isCaptchaVerified ? "bg-accent border-accent" : "bg-white/5 border-white/10 group-hover:border-white/20"
              )}>
                {isCaptchaVerified && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <span className="text-xs font-medium text-white/50 group-hover:text-white/70 transition-colors">Verify you are human</span>
            </div>
            <div className="flex flex-col items-end opacity-40">
               <ShieldCheck className="w-3.5 h-3.5" />
               <span className="text-[8px] font-bold uppercase tracking-widest mt-1">NOEMA Security</span>
            </div>
          </div>

          <button 
            type="submit"
            disabled={!isCaptchaVerified || status === 'AUTHENTICATING'}
            className={cn(
              "w-full h-14 rounded-xl text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-2xl",
              isCaptchaVerified && status !== 'AUTHENTICATING' 
                ? "bg-accent text-white hover:bg-accent/90 shadow-accent/20" 
                : "bg-white/5 text-white/20 cursor-not-allowed border border-white/5"
            )}
          >
            {status === 'AUTHENTICATING' ? 'Verifying Node...' : 'Continue'}
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="text-[10px] font-medium text-white/40">
            No account? <Link href="/login" className="text-accent hover:underline">Sign Up</Link> // <Link href="/login" className="text-accent hover:underline">Forgot password?</Link>
          </p>
          <button className="text-[10px] font-bold text-white/30 uppercase tracking-widest hover:text-accent transition-colors">
            Institution or high net-worth individual? <span className="text-accent/60">Contact us.</span>
          </button>
        </div>
      </motion.div>

      {/* Cookie Banner */}
      <AnimatePresence>
        {showCookieSettings && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 w-full bg-[#0c0e12]/80 backdrop-blur-xl border-t border-white/5 p-8 flex flex-col lg:flex-row items-center justify-between gap-8 z-[200]"
          >
            <div className="max-w-3xl text-left">
              <h3 className="text-lg font-bold text-white mb-2">Cookie Settings</h3>
              <p className="text-xs text-white/50 leading-relaxed font-medium">
                We and our third-party partners use cookies and similar technologies on this website to collect information about your device and how you interact with our content. We use this data to provide essential site functionality, analyze web traffic to improve our services, and deliver personalized observations tailored to your interests.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
               <button onClick={() => setShowCookieSettings(false)} className="px-8 py-3 bg-accent text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent/90 transition-all shadow-xl shadow-accent/20">Allow all</button>
               <button onClick={() => setShowCookieSettings(false)} className="px-8 py-3 bg-white/5 text-white/70 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 border border-white/5 transition-all">Reject all</button>
               <button className="text-[10px] font-bold text-white/40 uppercase tracking-widest hover:text-white transition-colors ml-4 underline underline-offset-4">Custom Preferences</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(' ')
}
