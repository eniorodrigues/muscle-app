import { useState } from 'react'
import type { WorkoutTemplate, WorkoutSession, WorkoutSet } from '../types'
import { getExerciseById } from '../data/exercises'
import { generateId, formatDate, formatDateLong, isToday } from '../lib/storage'

interface DailyWorkoutProps {
  templates: WorkoutTemplate[]
  sessions: WorkoutSession[]
  onSaveSession: (sessions: WorkoutSession[]) => void
}

function createDefaultSets(): WorkoutSet[] {
  return [
    { reps: 10, weight: 0, completed: false },
    { reps: 10, weight: 0, completed: false },
    { reps: 10, weight: 0, completed: false },
  ]
}

export default function DailyWorkout({ templates, sessions, onSaveSession }: DailyWorkoutProps) {
  const today = formatDate(new Date())
  const [selectedDate, setSelectedDate] = useState(today)
  const [activeSession, setActiveSession] = useState<WorkoutSession | null>(null)

  const dateSession = sessions.find((s) => s.date === selectedDate && !activeSession)
  const existingSession = activeSession ?? dateSession ?? null

  function shiftDate(days: number) {
    const d = new Date(selectedDate + 'T12:00:00')
    d.setDate(d.getDate() + days)
    setSelectedDate(formatDate(d))
    setActiveSession(null)
  }

  function startWorkout(template: WorkoutTemplate) {
    const existing = sessions.find((s) => s.date === selectedDate)
    if (existing) {
      setActiveSession(existing)
      return
    }
    const session: WorkoutSession = {
      id: generateId(),
      date: selectedDate,
      templateId: template.id,
      templateName: template.name,
      exercises: template.exerciseIds.map((id) => ({
        exerciseId: id,
        sets: createDefaultSets(),
      })),
      startedAt: new Date().toISOString(),
    }
    setActiveSession(session)
  }

  function updateSet(exerciseIndex: number, setIndex: number, field: keyof WorkoutSet, value: number | boolean) {
    if (!activeSession) return
    const updated = { ...activeSession }
    const sets = [...updated.exercises[exerciseIndex].sets]
    sets[setIndex] = { ...sets[setIndex], [field]: value }
    updated.exercises = [...updated.exercises]
    updated.exercises[exerciseIndex] = { ...updated.exercises[exerciseIndex], sets }
    setActiveSession(updated)
  }

  function addSet(exerciseIndex: number) {
    if (!activeSession) return
    const updated = { ...activeSession }
    const lastSet = updated.exercises[exerciseIndex].sets.at(-1)
    updated.exercises = [...updated.exercises]
    updated.exercises[exerciseIndex] = {
      ...updated.exercises[exerciseIndex],
      sets: [
        ...updated.exercises[exerciseIndex].sets,
        { reps: lastSet?.reps ?? 10, weight: lastSet?.weight ?? 0, completed: false },
      ],
    }
    setActiveSession(updated)
  }

  function finishWorkout() {
    if (!activeSession) return
    const completed: WorkoutSession = {
      ...activeSession,
      completedAt: new Date().toISOString(),
    }
    const filtered = sessions.filter((s) => s.date !== selectedDate)
    onSaveSession([...filtered, completed])
    setActiveSession(null)
  }

  function cancelWorkout() {
    setActiveSession(null)
  }

  const completedSets = activeSession
    ? activeSession.exercises.reduce(
        (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
        0
      )
    : 0
  const totalSets = activeSession
    ? activeSession.exercises.reduce((acc, ex) => acc + ex.sets.length, 0)
    : 0

  if (activeSession) {
    return (
      <div className="space-y-4 md:space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white md:text-2xl lg:text-3xl">{activeSession.templateName}</h1>
            <p className="text-sm text-slate-400 md:text-base">{formatDateLong(selectedDate)}</p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-sm font-medium text-emerald-400 md:text-lg">
              {completedSets}/{totalSets} séries
            </p>
          </div>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-700 md:h-2.5">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: totalSets ? `${(completedSets / totalSets) * 100}%` : '0%' }}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {activeSession.exercises.map((entry, exIdx) => {
            const exercise = getExerciseById(entry.exerciseId)
            const doneCount = entry.sets.filter((s) => s.completed).length
            return (
              <div
                key={entry.exerciseId}
                className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 md:p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-white md:text-lg">{exercise?.name}</h3>
                    <p className="text-xs text-slate-500 md:text-sm">
                      {doneCount}/{entry.sets.length} séries concluídas
                    </p>
                  </div>
                </div>

                <div className="mb-2 grid grid-cols-[2rem_1fr_1fr_2.5rem] gap-2 text-xs font-medium uppercase text-slate-500 md:grid-cols-[2.5rem_1fr_1fr_3rem] md:text-sm">
                  <span>#</span>
                  <span>Reps</span>
                  <span>Kg</span>
                  <span>✓</span>
                </div>

                {entry.sets.map((set, setIdx) => (
                  <div
                    key={setIdx}
                    className={`mb-2 grid grid-cols-[2rem_1fr_1fr_2.5rem] items-center gap-2 rounded-lg p-1 md:grid-cols-[2.5rem_1fr_1fr_3rem] ${
                      set.completed ? 'bg-emerald-500/10' : ''
                    }`}
                  >
                    <span className="text-center text-sm text-slate-400 md:text-base">{setIdx + 1}</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      value={set.reps || ''}
                      onChange={(e) => updateSet(exIdx, setIdx, 'reps', parseInt(e.target.value) || 0)}
                      className="rounded-lg border border-slate-600 bg-slate-700 px-3 py-2.5 text-center text-base text-white outline-none focus:border-emerald-500 md:py-3"
                    />
                    <input
                      type="number"
                      inputMode="decimal"
                      value={set.weight || ''}
                      onChange={(e) => updateSet(exIdx, setIdx, 'weight', parseFloat(e.target.value) || 0)}
                      className="rounded-lg border border-slate-600 bg-slate-700 px-3 py-2.5 text-center text-base text-white outline-none focus:border-emerald-500 md:py-3"
                    />
                    <button
                      onClick={() => updateSet(exIdx, setIdx, 'completed', !set.completed)}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors md:h-10 md:w-10 ${
                        set.completed
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-slate-600 bg-slate-700 text-slate-400 hover:border-emerald-500'
                      }`}
                    >
                      ✓
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => addSet(exIdx)}
                  className="mt-1 w-full rounded-lg border border-dashed border-slate-600 py-2.5 text-xs font-medium text-slate-400 hover:border-emerald-500 hover:text-emerald-400 md:text-sm"
                >
                  + Adicionar série
                </button>
              </div>
            )
          })}
        </div>

        <div className="flex gap-3 pb-4 md:max-w-lg md:pb-0">
          <button
            onClick={cancelWorkout}
            className="flex-1 rounded-xl border border-slate-600 py-3.5 font-semibold text-slate-300 hover:bg-slate-800 md:py-4"
          >
            Cancelar
          </button>
          <button
            onClick={finishWorkout}
            className="flex-1 rounded-xl bg-emerald-500 py-3.5 font-semibold text-white hover:bg-emerald-400 md:py-4 md:text-lg"
          >
            Finalizar Treino
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="md:hidden">
        <h1 className="text-2xl font-bold text-white">Treino do Dia</h1>
        <p className="text-sm text-slate-400">Selecione a data e inicie seu treino</p>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
        <div className="flex flex-1 items-center justify-between rounded-xl border border-slate-700 bg-slate-800 p-3 md:max-w-md md:p-4">
          <button
            onClick={() => shiftDate(-1)}
            className="rounded-lg bg-slate-700 px-4 py-2 text-lg text-white hover:bg-slate-600 md:px-5 md:py-2.5"
          >
            ‹
          </button>
          <div className="text-center">
            <p className="font-semibold capitalize text-white md:text-lg">{formatDateLong(selectedDate)}</p>
            {isToday(selectedDate) && (
              <span className="text-xs font-medium text-emerald-400 md:text-sm">Hoje</span>
            )}
          </div>
          <button
            onClick={() => shiftDate(1)}
            className="rounded-lg bg-slate-700 px-4 py-2 text-lg text-white hover:bg-slate-600 md:px-5 md:py-2.5"
          >
            ›
          </button>
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => {
            setSelectedDate(e.target.value)
            setActiveSession(null)
          }}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white outline-none focus:border-emerald-500 md:max-w-xs md:py-3.5"
        />
      </div>

      {existingSession ? (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 md:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase text-emerald-400 md:text-sm">Treino registrado</p>
              <h3 className="mt-1 font-semibold text-white md:text-xl">{existingSession.templateName}</h3>
              <p className="mt-1 text-sm text-slate-400 md:text-base">
                {existingSession.exercises.reduce(
                  (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
                  0
                )}{' '}
                séries concluídas
              </p>
            </div>
            <button
              onClick={() => setActiveSession(existingSession)}
              className="shrink-0 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-400 sm:px-6 sm:py-3 md:text-base"
            >
              Ver / Editar
            </button>
          </div>
        </div>
      ) : templates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-800/40 p-8 text-center">
          <p className="text-4xl">📝</p>
          <p className="mt-3 font-medium text-slate-300">Crie um treino primeiro</p>
          <p className="mt-1 text-sm text-slate-500">
            Vá em "Montar" para criar seu treino personalizado
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          <p className="text-sm font-medium text-slate-400 md:col-span-full md:text-base">Escolha um treino para iniciar:</p>
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => startWorkout(template)}
              className="flex w-full items-center justify-between rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 text-left transition-colors hover:border-emerald-500/50 hover:bg-slate-800 md:p-5"
            >
              <div>
                <h3 className="font-semibold text-white md:text-lg">{template.name}</h3>
                <p className="mt-0.5 text-sm text-slate-400">
                  {template.exerciseIds.length} exercícios
                </p>
              </div>
              <span className="shrink-0 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white md:px-5 md:py-2.5">
                Iniciar
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
