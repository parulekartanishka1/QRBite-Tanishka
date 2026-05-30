'use client'

import { useState, useEffect } from 'react'
import { ChefHat, Maximize2, Minimize2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function KitchenHeader({
  receivedCount = 0,
  preparingCount = 0,
  readyCount = 0,
}) {
  const [time, setTime] = useState('')
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Update ticking clock every second
  useEffect(() => {
    const formatTime = () => {
      const now = new Date()
      return now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
    }

    const timeoutId = setTimeout(() => {
      setTime(formatTime())
    }, 0)
    const interval = setInterval(() => {
      setTime(formatTime())
    }, 1000)

    return () => {
      clearTimeout(timeoutId)
      clearInterval(interval)
    }
  }, [])

  // Fullscreen helper functions
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true)
      }).catch((err) => {
        console.error(`Error enabling fullscreen: ${err.message}`)
      })
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false)
      })
    }
  }

  // Sync fullscreen state if user exits via ESC key
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/65 px-6 py-3.5 backdrop-blur-md">
      <div className="mx-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Brand/Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/35">
            <ChefHat className="h-5.5 w-5.5" />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[8px] font-black text-black">
              LIVE
            </span>
          </div>
          <div>
            <h1 className="flex items-center gap-1.5 text-base font-black tracking-wide text-foreground">
              QRBite <span className="text-brand font-light">Kitchen</span>
            </h1>
            <p className="text-[10px] text-muted-foreground tracking-widest uppercase">
              Operations Center
            </p>
          </div>
        </div>

        {/* Live Statistics (Tablet/Desktop display) */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-2 rounded-lg border border-border bg-black/20 px-3 py-1.5 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-brand animate-pulse" />
            <span className="text-muted-foreground">Received:</span>
            <span className="text-foreground">{receivedCount}</span>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-border bg-black/20 px-3 py-1.5 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-muted-foreground">Preparing:</span>
            <span className="text-foreground">{preparingCount}</span>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-border bg-black/20 px-3 py-1.5 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-muted-foreground">Ready:</span>
            <span className="text-foreground">{readyCount}</span>
          </div>
        </div>

        {/* Action Panel & Clock */}
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          {/* Ticking Clock */}
          <div className="rounded-lg border border-border bg-black/30 px-3 py-1.5 font-mono text-xs font-bold text-primary shadow-inner tracking-wider">
            {time}
          </div>

          {/* Fullscreen Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-4 w-4" />
                <span className="hidden sm:inline">Exit Screen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
