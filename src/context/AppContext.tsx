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

export const MUSIC_URL = 'https://files.catbox.moe/p5gn3d.mp3'

interface AppState {
  step: Step
  selectedMood: string | null
  selectedRestaurant: Restaurant | null
  selectedDate: Date | null
  selectedTime: string | null
  isMuted: boolean
  isPlaying: boolean
  isLoading: boolean
  hasAudioError: boolean
  audioErrorMessage: string | null
  volume: number
  noStage: 'first' | 'final'
}

interface AppContextValue extends AppState {
  goTo: (step: Step) => void
  setMood: (mood: string) => void
  setRestaurant: (r: Restaurant) => void
  setDate: (d: Date) => void
  setTime: (t: string) => void
  toggleMute: () => void
  setVolume: (val: number) => void
  audioRef: React.RefObject<HTMLAudioElement | null>
  playMusic: () => Promise<void>
  pauseMusic: () => void
  togglePlay: () => void
  retryMusic: () => void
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
  const [isLoading, setIsLoading] = useState(false)
  const [hasAudioError, setHasAudioError] = useState(false)
  const [audioErrorMessage, setAudioErrorMessage] = useState<string | null>(null)
  const [volume, setVolumeState] = useState(0.7)
  const [noStage, setNoStageState] = useState<'first' | 'final'>('first')
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Single persistent audio instance across the entire application
    const audio = new Audio()
    audio.src = MUSIC_URL
    audio.preload = 'metadata'
    audio.loop = true
    audio.volume = volume
    audioRef.current = audio

    const onPlay = () => {
      setIsPlaying(true)
      setIsLoading(false)
      setHasAudioError(false)
      setAudioErrorMessage(null)
    }

    const onPause = () => {
      setIsPlaying(false)
      setIsLoading(false)
    }

    const onWaiting = () => {
      setIsLoading(true)
    }

    const onPlaying = () => {
      setIsPlaying(true)
      setIsLoading(false)
      setHasAudioError(false)
      setAudioErrorMessage(null)
    }

    const onError = () => {
      setIsPlaying(false)
      setIsLoading(false)
      setHasAudioError(true)
      setAudioErrorMessage("Music couldn't load — tap play to try again.")
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('waiting', onWaiting)
    audio.addEventListener('playing', onPlaying)
    audio.addEventListener('error', onError)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('waiting', onWaiting)
      audio.removeEventListener('playing', onPlaying)
      audio.removeEventListener('error', onError)
      audio.pause()
      audio.src = ''
    }
  }, [])

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val))
    setVolumeState(clamped)
    if (audioRef.current) {
      audioRef.current.volume = clamped
      if (clamped > 0 && isMuted) {
        audioRef.current.muted = false
        setIsMuted(false)
      }
    }
  }, [isMuted])

  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const next = !prev
      if (audioRef.current) {
        audioRef.current.muted = next
      }
      return next
    })
  }, [])

  const playMusic = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      setIsLoading(true)
      setHasAudioError(false)
      setAudioErrorMessage(null)
      await audio.play()
    } catch {
      // Autoplay blocked by browser or pause requested
      setIsPlaying(false)
      setIsLoading(false)
    }
  }, [])

  const pauseMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseMusic()
    } else {
      playMusic()
    }
  }, [isPlaying, pauseMusic, playMusic])

  const retryMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.load()
      playMusic()
    }
  }, [playMusic])

  const goTo = useCallback((s: Step) => {
    setStep(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const reset = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setStep('home')
    setSelectedMood(null)
    setSelectedRestaurant(null)
    setSelectedDate(null)
    setSelectedTime(null)
    setNoStageState('first')
  }, [])

  return (
    <Ctx.Provider value={{
      step,
      selectedMood,
      selectedRestaurant,
      selectedDate,
      selectedTime,
      isMuted,
      isPlaying,
      isLoading,
      hasAudioError,
      audioErrorMessage,
      volume,
      noStage,
      goTo,
      setMood: setSelectedMood,
      setRestaurant: setSelectedRestaurant,
      setDate: setSelectedDate,
      setTime: setSelectedTime,
      toggleMute,
      setVolume,
      audioRef,
      playMusic,
      pauseMusic,
      togglePlay,
      retryMusic,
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
