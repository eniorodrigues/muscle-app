import { useState, useEffect, useCallback } from 'react'
import type { Tab, WorkoutTemplate, WorkoutSession } from './types'
import {
  loadTemplates,
  saveTemplates,
  loadSessions,
  saveSessions,
} from './lib/storage'
import { NAV_ITEMS } from './components/nav-items'
import SideNav from './components/SideNav'
import BottomNav from './components/BottomNav'
import ExerciseLibrary from './components/ExerciseLibrary'
import WorkoutBuilder from './components/WorkoutBuilder'
import DailyWorkout from './components/DailyWorkout'
import History from './components/History'

export default function App() {
  const [tab, setTab] = useState<Tab>('today')
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([])
  const [sessions, setSessions] = useState<WorkoutSession[]>([])

  useEffect(() => {
    setTemplates(loadTemplates())
    setSessions(loadSessions())
  }, [])

  const handleSaveTemplates = useCallback((updated: WorkoutTemplate[]) => {
    setTemplates(updated)
    saveTemplates(updated)
  }, [])

  const handleSaveSessions = useCallback((updated: WorkoutSession[]) => {
    setSessions(updated)
    saveSessions(updated)
  }, [])

  const handleDeleteSession = useCallback(
    (id: string) => {
      const updated = sessions.filter((s) => s.id !== id)
      setSessions(updated)
      saveSessions(updated)
    },
    [sessions]
  )

  const activeNav = NAV_ITEMS.find((n) => n.id === tab)

  return (
    <div className="min-h-dvh w-full bg-slate-900">
      <SideNav active={tab} onChange={setTab} />

      <div className="desktop-main flex min-h-dvh w-full min-w-0 flex-col">
        <header className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/95 backdrop-blur-lg safe-top md:hidden">
          <div className="safe-x flex items-center gap-3 py-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-lg font-bold text-white">
              M
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-bold leading-tight text-white">Muscle</h1>
              <p className="truncate text-[11px] text-slate-400">{activeNav?.description}</p>
            </div>
          </div>
        </header>

        <header className="sticky top-0 z-30 hidden border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-lg md:block">
          <div className="px-6 py-5 lg:px-10 lg:py-6">
            <h1 className="text-2xl font-bold text-white lg:text-3xl">{activeNav?.label}</h1>
            <p className="mt-1 text-sm text-slate-400 lg:text-base">{activeNav?.description}</p>
          </div>
        </header>

        <main className="mobile-main safe-x flex-1 py-4 md:px-6 md:py-6 lg:px-10 lg:py-8">
          <div className="mx-auto w-full max-w-full md:max-w-4xl lg:max-w-6xl xl:max-w-7xl">
            {tab === 'exercises' && <ExerciseLibrary />}
            {tab === 'build' && (
              <WorkoutBuilder templates={templates} onSave={handleSaveTemplates} />
            )}
            {tab === 'today' && (
              <DailyWorkout
                templates={templates}
                sessions={sessions}
                onSaveSession={handleSaveSessions}
              />
            )}
            {tab === 'history' && (
              <History sessions={sessions} onDelete={handleDeleteSession} />
            )}
          </div>
        </main>
      </div>

      <BottomNav active={tab} onChange={setTab} />
    </div>
  )
}
