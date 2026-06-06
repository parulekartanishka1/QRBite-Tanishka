'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  QrCode, Mail, Lock, User, AlertCircle,
  Loader2, ChefHat, ShieldCheck,
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

const ROLES = [
  { value: 'admin',   label: 'Admin',   icon: ShieldCheck, desc: 'Full restaurant management access' },
  { value: 'kitchen', label: 'Kitchen', icon: ChefHat,      desc: 'Kitchen order queue access only'   },
]

export default function AdminLoginPage() {
  const router = useRouter()

  // ── Mode toggle ───────────────────────────────────────────────
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'

  // ── Shared fields ────────────────────────────────────────────
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')

  // ── Sign-up only fields ──────────────────────────────────────
  const [displayName, setDisplayName] = useState('')
  const [role,        setRole]        = useState('admin')

  // ── UI state ─────────────────────────────────────────────────
  const [error,    setError]    = useState('')
  const [success,  setSuccess]  = useState('')
  const [loading,  setLoading]  = useState(false)

  // ── Handlers ─────────────────────────────────────────────────
  async function handleSignIn(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
      if (authError) { setError(authError.message); return }
      router.push('/admin/dashboard')
    } catch {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleSignUp(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!displayName.trim()) { setError('Please enter your display name.'); return }
    if (password.length < 8)  { setError('Password must be at least 8 characters.'); return }

    setLoading(true)
    try {
      // 1. Create the Supabase Auth user
      const { data, error: authError } = await supabase.auth.signUp({ email, password })
      if (authError) { setError(authError.message); return }

      const userId = data.user?.id
      if (!userId) { setError('Signup succeeded but no user ID was returned. Please try again.'); return }

      // 2. Insert the profile row (allowed by "User insert own profile" RLS policy)
      const { error: profileError } = await supabase.from('profiles').insert({
        id:           userId,
        role:         role,
        display_name: displayName.trim(),
        email:        email.toLowerCase().trim(),
      })

      if (profileError) {
        setError(`Account created but profile setup failed: ${profileError.message}`)
        return
      }

      // 3. Success — check if email confirmation is required
      if (data.session) {
        // Email confirmation is OFF → user is logged in immediately
        router.push('/admin/dashboard')
      } else {
        // Email confirmation is ON → prompt user to check inbox
        setSuccess('Account created! Please check your email inbox to confirm your address, then sign in.')
        setMode('signin')
      }
    } catch {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const isSignUp  = mode === 'signup'
  const onSubmit  = isSignUp ? handleSignUp : handleSignIn

  // ── Render ──────────────────────────────────────────────────
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary glow-brand"
          >
            <QrCode className="h-7 w-7 text-primary-foreground" />
          </motion.div>
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              QR<span className="text-primary">Bite</span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">Admin Portal</p>
          </div>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-6 ring-1 ring-white/8">

          {/* Header */}
          <AnimatePresence mode="wait">
            <motion.div
              key={mode + '-header'}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="mb-6"
            >
              <h2 className="text-lg font-semibold text-foreground">
                {isSignUp ? 'Create account' : 'Welcome back'}
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {isSignUp
                  ? 'Sign up to access the restaurant system'
                  : 'Sign in to manage your restaurant'}
              </p>
            </motion.div>
          </AnimatePresence>

          <form id="admin-auth-form" onSubmit={onSubmit} className="space-y-4">

            {/* Display Name — sign up only */}
            <AnimatePresence>
              {isSignUp && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginBottom: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  <label htmlFor="signup-name" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Display Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="signup-name"
                      type="text"
                      autoComplete="name"
                      required={isSignUp}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="e.g. Tanishka"
                      className="w-full rounded-lg border border-input bg-surface py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="login-email" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@restaurant.com"
                  className="w-full rounded-lg border border-input bg-surface py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="login-password" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="login-password"
                  type="password"
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isSignUp ? 'Min. 8 characters' : '••••••••'}
                  className="w-full rounded-lg border border-input bg-surface py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            {/* Role selector — sign up only */}
            <AnimatePresence>
              {isSignUp && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Role
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {ROLES.map(({ value, label, icon: Icon, desc }) => (
                      <button
                        key={value}
                        id={`role-${value}`}
                        type="button"
                        onClick={() => setRole(value)}
                        className={`flex flex-col gap-1.5 rounded-lg border p-3 text-left transition-all ${
                          role === value
                            ? 'border-primary/50 bg-primary/10 ring-1 ring-primary/30'
                            : 'border-input bg-surface hover:bg-white/5'
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${role === value ? 'text-primary' : 'text-muted-foreground'}`} />
                        <p className={`text-xs font-semibold ${role === value ? 'text-primary' : 'text-foreground'}`}>
                          {label}
                        </p>
                        <p className="text-[10px] leading-snug text-muted-foreground">{desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error banner */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Success banner */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-3 py-2.5 text-sm text-green-400"
              >
                <span>{success}</span>
              </motion.div>
            )}

            {/* Submit */}
            <button
              id="auth-submit-btn"
              type="submit"
              disabled={loading}
              className="relative mt-2 w-full overflow-hidden rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 glow-brand"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {isSignUp ? 'Creating account…' : 'Signing in…'}
                </span>
              ) : (
                isSignUp ? 'Create Account' : 'Sign In'
              )}
            </button>
          </form>

          {/* Mode toggle */}
          <p className="mt-5 text-center text-xs text-muted-foreground">
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            {' '}
            <button
              id="auth-mode-toggle"
              type="button"
              onClick={() => { setMode(isSignUp ? 'signin' : 'signup'); setError(''); setSuccess('') }}
              className="font-semibold text-primary hover:underline"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          QRBite Restaurant Management System
        </p>
      </motion.div>
    </main>
  )
}
