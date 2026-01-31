"use client"

import { Search, Bell, Command, User, LogOut, ShieldCheck, Globe } from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '@/store/useAuthStore'
import { useUIStore } from '@/store/useUIStore'
import { ChainSelector } from '@/components/shared/ChainSelector'
import { MultichainMonitor } from '@/components/shared/MultichainMonitor'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const user = useAuthStore(state => state.user)
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  const isConnecting = useAuthStore(state => state.isConnecting)
  const login = useAuthStore(state => state.login)
  const logout = useAuthStore(state => state.logout)
  
  const activeModal = useUIStore(state => state.activeModal)
  const openModal = useUIStore(state => state.openModal)
  const closeModal = useUIStore(state => state.closeModal)
  
  const [isProfileOpen, setProfileOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  const handleLogin = async (provider: 'wallet' | 'google') => {
    closeModal()
    await login(provider)
  }

  const handleNavigation = (path: string, name: string, e?: React.MouseEvent) => {
    // Ensure event is not blocked
    if (e) {
      e.stopPropagation()
    }
    
    router.push(path)
  }

  return (
    <>
      <nav className="fixed top-0 w-full z-50 glass h-14 flex items-center justify-between px-6 lg:px-10 border-b border-white/[0.05]">
        {/* Left: Branding & Core Nav */}
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 blur-lg rounded-full group-hover:bg-accent/40 transition-all" />
              <Command className="w-8 h-8 text-white relative z-10" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold tracking-tighter text-white transition-colors duration-200 group-hover:text-accent">NOEMA</span>
              <span className="text-[7px] font-bold text-accent uppercase tracking-[0.4em] leading-tight opacity-60">Intelligence</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center gap-8 relative z-[999]">
            {[
              { name: 'Dashboard', path: '/dashboard' },
              { name: 'Signals', path: '/signals' },
              { name: 'Intelligence', path: '/news' },
              { name: 'Observatory', path: '/entity/JumpTrading' },
            ].map((item) => (
              <button
                key={item.path}
                onClick={(e) => handleNavigation(item.path, item.name, e)}
                className={clsx(
                  "text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 relative pointer-events-auto",
                  isActive(item.path) ? "text-white" : "text-text-tertiary hover:text-white"
                )}
                style={{ zIndex: 1000 }}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* Center: Subtle Search */}
        <div className="flex-1 max-w-sm mx-6 relative hidden md:block">
           <Search className="w-3.5 h-3.5 text-text-tertiary absolute left-4 top-1/2 -translate-y-1/2" />
           <input 
             type="text" 
             placeholder="Search network intelligence..." 
             className="w-full bg-white/[0.03] border border-white/[0.05] rounded-lg py-1.5 pl-10 pr-4 text-xs text-text-primary focus:outline-none focus:border-accent/30 focus:bg-white/[0.06] transition-all duration-200 placeholder:text-text-tertiary/50 selection:bg-accent/20"
           />
        </div>
        
        {/* Right: Actions */}
        <div className="flex items-center gap-6">
          <MultichainMonitor />
          <ChainSelector />
          
          <Link href="/signals" className="relative group p-2">
            <Bell className="w-4.5 h-4.5 text-text-tertiary group-hover:text-white transition-colors duration-200" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full border border-background shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
          </Link>

          {/* User Connector */}
          <div className="flex items-center gap-4 pl-6 border-l border-white/[0.05]">
             {isAuthenticated && user ? (
               <div className="relative">
                 <button 
                   onClick={() => setProfileOpen(!isProfileOpen)}
                   className="flex items-center gap-3 group"
                 >
                    <div className="flex flex-col items-end hidden sm:flex">
                       <span className="text-[10px] font-mono font-bold text-white tracking-widest">{user.name}</span>
                       <span className="text-[8px] font-bold text-accent uppercase tracking-[0.2em] leading-none mt-1">Institutional Access</span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-surface-highlight border border-white/5 flex items-center justify-center relative overflow-hidden transition-all duration-200 group-hover:border-accent/40">
                       <div className="absolute inset-0 bg-gradient-to-br from-accent to-indigo-600 opacity-20 group-hover:opacity-40 transition-opacity" />
                       <User className="w-4 h-4 text-accent relative z-10" />
                    </div>
                 </button>

                 <AnimatePresence>
                   {isProfileOpen && (
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.98, y: 5 }}
                       animate={{ opacity: 1, scale: 1, y: 0 }}
                       exit={{ opacity: 0, scale: 0.98, y: 5 }}
                       transition={{ duration: 0.15, ease: "easeOut" }}
                       className="absolute right-0 mt-4 w-56 glass-card p-2 rounded-2xl border border-white/[0.08] shadow-2xl z-50 overflow-hidden"
                     >
                        <div className="p-3 mb-1">
                           <p className="text-[9px] font-bold text-text-tertiary uppercase tracking-widest mb-1">Signed in as</p>
                           <p className="text-xs font-bold text-white truncate">{user.email || user.address}</p>
                        </div>
                        <div className="h-[1px] bg-white/[0.05] mx-2 mb-1" />
                        <button className="w-full text-left p-3 rounded-xl hover:bg-white/[0.03] flex items-center gap-3 transition-colors duration-150 group">
                           <ShieldCheck className="w-4 h-4 text-text-tertiary group-hover:text-accent" />
                           <span className="text-[10px] font-bold text-text-secondary group-hover:text-white uppercase tracking-widest">Logic Prefs</span>
                        </button>
                        <button 
                          onClick={() => { logout(); setProfileOpen(false); }}
                          className="w-full text-left p-3 rounded-xl hover:bg-red-500/5 flex items-center gap-3 transition-colors duration-150 group"
                        >
                           <LogOut className="w-4 h-4 text-text-tertiary group-hover:text-red-500" />
                           <span className="text-[10px] font-bold text-text-secondary group-hover:text-red-500 uppercase tracking-widest">Close Session</span>
                        </button>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             ) : (
                <button 
                  onClick={() => openModal('LOGIN')}
                  className="px-8 py-2 bg-white text-background rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-200 shadow-lg hover:shadow-accent/20 active:scale-95"
                >
                  {isConnecting ? 'Verifying...' : 'Log In'}
                </button>
             )}
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      {activeModal === 'LOGIN' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div 
            onClick={() => closeModal()}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200"
          />
          <div className="relative w-full max-w-md glass-card p-10 lg:p-14 rounded-[3rem] border border-white/[0.08] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
             <div className="absolute top-0 right-0 w-64 h-64 bg-accent/[0.05] blur-[100px] -z-10" />
             
             <div className="text-center mb-10">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-accent/20">
                   <Command className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-display font-bold text-white tracking-tight mb-2">Connect to NOEMA</h2>
                <p className="text-sm text-text-tertiary font-medium">Select your preferred cognitive identity provider.</p>
             </div>

             <div className="space-y-4">
                <button 
                  onClick={() => handleLogin('wallet')}
                  className="w-full p-6 bg-white/[0.02] border border-white/[0.05] hover:border-accent/40 rounded-[2rem] flex items-center justify-between group transition-all duration-200 active:scale-[0.98]"
                >
                   <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-accent/[0.05] flex items-center justify-center text-accent">
                         <Globe className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                         <p className="text-sm font-bold text-white uppercase tracking-widest">Web3 Identity</p>
                         <p className="text-[10px] text-text-tertiary uppercase font-mono mt-1">Metamask / Phantom / WalletConnect</p>
                      </div>
                   </div>
                   <div className="w-2 h-2 rounded-full border border-white/20 group-hover:bg-accent group-hover:border-accent transition-all duration-200" />
                </button>

                <button 
                  onClick={() => handleLogin('google')}
                  className="w-full p-6 bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.1] rounded-[2rem] flex items-center justify-between group transition-all duration-200 active:scale-[0.98]"
                >
                   <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-white/[0.03] flex items-center justify-center text-white">
                         <User className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                         <p className="text-sm font-bold text-white uppercase tracking-widest">Google Auth</p>
                         <p className="text-[10px] text-text-tertiary uppercase font-mono mt-1">alpha-institutional-pipeline</p>
                      </div>
                   </div>
                   <div className="w-2 h-2 rounded-full border border-white/20 group-hover:bg-white/40 group-hover:border-white/40 transition-all duration-200" />
                </button>
             </div>

             <p className="mt-10 text-[9px] text-center text-text-tertiary font-bold uppercase tracking-[0.3em] opacity-40 leading-relaxed">
                "Connection authorizes the indexing of behavioral awareness for your specific node."
             </p>
          </div>
        </div>
      )}
    </>
  )
}
