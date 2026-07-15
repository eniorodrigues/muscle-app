import { useMemo } from 'react'
import type { WorkoutSession } from '../types'
import { getExerciseById } from '../data/exercises'
import { formatDateBR } from '../lib/storage'

interface HistoryProps {
  sessions: WorkoutSession[]
  onDelete: (id: string) => void
}

export default function History({ sessions, onDelete }: HistoryProps) {
  const sorted = useMemo(
    () => [...sessions].sort((a, b) => b.date.localeCompare(a.date)),
    [sessions]
  )

  const grouped = useMemo(() => {
    const map = new Map<string, WorkoutSession[]>()
    for (const s of sorted) {
      const monthKey = s.date.slice(0, 7)
      if (!map.has(monthKey)) map.set(monthKey, [])
      map.get(monthKey)!.push(s)
    }
    return map
  }, [sorted])

  function monthLabel(key: string) {
    const [y, m] = key.split('-')
    const date = new Date(parseInt(y), parseInt(m) - 1, 1)
    return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
  }

  const totalWorkouts = sessions.length
  const totalSets = sessions.reduce(
    (acc, s) =>
      acc + s.exercises.reduce((a, ex) => a + ex.sets.filter((set) => set.completed).length, 0),
    0
  )

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="md:hidden">
        <h1 className="text-2xl font-bold text-white">Histórico</h1>
        <p className="text-sm text-slate-400">Seus treinos registrados</p>
      </div>

      {totalWorkouts > 0 && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 text-center md:p-6">
            <p className="text-2xl font-bold text-emerald-400 md:text-4xl">{totalWorkouts}</p>
            <p className="text-xs text-slate-400 md:text-sm">Treinos</p>
          </div>
          <div className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 text-center md:p-6">
            <p className="text-2xl font-bold text-emerald-400 md:text-4xl">{totalSets}</p>
            <p className="text-xs text-slate-400 md:text-sm">Séries feitas</p>
          </div>
        </div>
      )}

      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-800/40 p-8 text-center">
          <p className="text-4xl">📊</p>
          <p className="mt-3 font-medium text-slate-300">Nenhum treino registrado</p>
          <p className="mt-1 text-sm text-slate-500">
            Complete um treino na aba "Treino" para ver o histórico
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Array.from(grouped.entries()).map(([monthKey, monthSessions]) => (
            <section key={monthKey}>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
                {monthLabel(monthKey)}
              </h2>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {monthSessions.map((session) => {
                  const completedSets = session.exercises.reduce(
                    (acc, ex) => acc + ex.sets.filter((s) => s.completed).length,
                    0
                  )
                  const totalVolume = session.exercises.reduce(
                    (acc, ex) =>
                      acc +
                      ex.sets
                        .filter((s) => s.completed)
                        .reduce((a, s) => a + s.reps * s.weight, 0),
                    0
                  )
                  return (
                    <div
                      key={session.id}
                      className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 md:p-5"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs text-slate-500">{formatDateBR(session.date)}</p>
                          <h3 className="mt-0.5 font-semibold text-white">{session.templateName}</h3>
                          <p className="mt-1 text-sm text-slate-400">
                            {completedSets} séries · {session.exercises.length} exercícios
                            {totalVolume > 0 && ` · ${totalVolume.toLocaleString('pt-BR')} kg volume`}
                          </p>
                        </div>
                        <button
                          onClick={() => onDelete(session.id)}
                          className="rounded-lg bg-red-500/20 px-2.5 py-1 text-xs font-medium text-red-400 hover:bg-red-500/30"
                        >
                          Excluir
                        </button>
                      </div>

                      <details className="mt-3">
                        <summary className="cursor-pointer text-xs font-medium text-emerald-400">
                          Ver detalhes
                        </summary>
                        <div className="mt-2 space-y-2">
                          {session.exercises.map((entry) => {
                            const exercise = getExerciseById(entry.exerciseId)
                            const doneSets = entry.sets.filter((s) => s.completed)
                            if (doneSets.length === 0) return null
                            return (
                              <div key={entry.exerciseId} className="rounded-lg bg-slate-700/50 p-2.5">
                                <p className="text-sm font-medium text-white">{exercise?.name}</p>
                                <div className="mt-1 flex flex-wrap gap-2">
                                  {doneSets.map((set, i) => (
                                    <span
                                      key={i}
                                      className="rounded-md bg-slate-600/80 px-2 py-0.5 text-xs text-slate-300"
                                    >
                                      {set.reps} reps
                                      {set.weight > 0 && ` × ${set.weight}kg`}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </details>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
