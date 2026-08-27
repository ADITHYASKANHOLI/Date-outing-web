import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'

export type Step =
  | 'home'
  | 'music'
  | 'mood'
  | 'invite'
  | 'no'
  | 'yes'
  | 'restaurants'
  | 'choice'
  | 'datetime'
  | 'summary'
  | 'confirmation'

export interface Restaurant {
  id: string
  name: string
  cuisine: string[]
  location: string
  description: string
  priceCategory: string
  emoji: string
}

interface AppState {
  step: Step
  selectedMood: string | null
  selectedRestaurant: Restaurant | null
  selectedDate: Date | null
  selectedTime: string | null
  isMuted: boolean
  isPlaying: boolean
  noStage: 'first' | 'final'
}

interface AppContextValue extends AppState {
  goTo: (step: Step) => void
  setMood: (mood: string) => void
  setRestaurant: (r: Restaurant) => void
  setDate: (d: Date) => void
  setTime: (t: string) => void
  toggleMute: () => void
  audioRef: React.RefObject<HTMLAudioElement | null>
  startMusic: () => void
  setNoStage: (s: 'first' | 'final') => void
  reset: () => void
}

const Ctx = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [step, setStep] = useState<Step>('home')
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [noStage, setNoStageState] = useState<'first' | 'final'>('first')
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audio = new Audio('/music/invitation-song.mp3')
    audio.loop = true
    audio.volume = 0.7
    audioRef.current = audio

    audio.addEventListener('play', () => setIsPlaying(true))
    audio.addEventListener('pause', () => setIsPlaying(false))
    audio.addEventListener('error', () => {
      // File not found — that's okay, player shows gracefully
    })

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted
    }
  }, [isMuted])

  const startMusic = useCallback(() => {
    audioRef.current?.play().catch(() => { /* autoplay policy — user must interact */ })
  }, [])

  const goTo = useCallback((s: Step) => {
    setStep(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const reset = useCallback(() => {
    audioRef.current?.pause()
    if (audioRef.current) audioRef.current.currentTime = 0
    setStep('home')
    setSelectedMood(null)
    setSelectedRestaurant(null)
    setSelectedDate(null)
    setSelectedTime(null)
    setNoStageState('first')
  }, [])

  return (
    <Ctx.Provider value={{
      step, selectedMood, selectedRestaurant, selectedDate, selectedTime,
      isMuted, isPlaying, noStage,
      goTo,
      setMood: setSelectedMood,
      setRestaurant: setSelectedRestaurant,
      setDate: setSelectedDate,
      setTime: setSelectedTime,
      toggleMute: () => setIsMuted(m => !m),
      audioRef,
      startMusic,
      setNoStage: setNoStageState,
      reset,
    }}>
      {children}
    </Ctx.Provider>
  )
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
