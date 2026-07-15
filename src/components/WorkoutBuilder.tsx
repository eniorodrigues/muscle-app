import { useState, useMemo } from 'react'
import type { WorkoutTemplate } from '../types'
import { exercises, CATEGORIES, getExerciseById } from '../data/exercises'
import { generateId } from '../lib/storage'

interface WorkoutBuilderProps {
  templates: WorkoutTemplate[]
  onSave: (templates: WorkoutTemplate[]) => void
}

export default function WorkoutBuilder({ templates, onSave }: WorkoutBuilderProps) {
  const [editing, setEditing] = useState<WorkoutTemplate | null>(null)
  const [name, setName] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState<string | null>(null)

  const filteredExercises = useMemo(() => {
    let list = exercises
    if (filterCat) list = list.filter((e) => e.category === filterCat)
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter((e) => e.name.toLowerCase().includes(q))
    }
    return list
  }, [search, filterCat])

  function startNew() {
    setEditing({ id: generateId(), name: '', exerciseIds: [], createdAt: new Date().toISOString() })
    setName('')
    setSelectedIds([])
    setSearch('')
    setFilterCat(null)
  }

  function startEdit(template: WorkoutTemplate) {
    setEditing(template)
    setName(template.name)
    setSelectedIds([...template.exerciseIds])
  }

  function toggleExercise(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  function handleSave() {
    if (!editing || !name.trim() || selectedIds.length === 0) return
    const updated: WorkoutTemplate = {
      ...editing,
      name: name.trim(),
      exerciseIds: selectedIds,
    }
    const exists = templates.find((t) => t.id === updated.id)
    const newTemplates = exists
      ? templates.map((t) => (t.id === updated.id ? updated : t))
      : [...templates, updated]
    onSave(newTemplates)
    setEditing(null)
  }

  function handleDelete(id: string) {
    onSave(templates.filter((t) => t.id !== id))
    if (editing?.id === id) setEditing(null)
  }

  if (editing) {
    return (
      <div className="space-y-4 md:space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setEditing(null)}
            className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-300 hover:bg-slate-700 md:px-4 md:py-2.5"
          >
            ← Voltar
          </button>
          <h1 className="text-xl font-bold text-white md:text-2xl">
            {templates.find((t) => t.id === editing.id) ? 'Editar' : 'Novo'} Treino
          </h1>
        </div>

        <input
          type="text"
          placeholder="Nome do treino (ex: Peito e Tríceps)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white placeholder-slate-500 outline-none focus:border-emerald-500 md:max-w-lg md:py-3.5 md:text-lg"
        />

        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-start">
          <div className="space-y-4">
            {selectedIds.length > 0 && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 md:p-4">
                <p className="mb-2 text-xs font-semibold uppercase text-emerald-400 md:text-sm">
                  Selecionados ({selectedIds.length})
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedIds.map((id) => {
                    const ex = getExerciseById(id)
                    return (
                      <button
                        key={id}
                        onClick={() => toggleExercise(id)}
                        className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300 md:text-sm"
                      >
                        {ex?.name} ✕
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            <input
              type="search"
              placeholder="Buscar exercício..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white placeholder-slate-500 outline-none focus:border-emerald-500 md:py-3.5"
            />

            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none md:flex-wrap md:overflow-visible">
              <button
                onClick={() => setFilterCat(null)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium md:px-4 md:py-1.5 md:text-sm ${
                  !filterCat ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                Todos
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilterCat(filterCat === cat.id ? null : cat.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium md:px-4 md:py-1.5 md:text-sm ${
                    filterCat === cat.id ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 max-h-[50vh] space-y-1 overflow-y-auto lg:mt-0 lg:max-h-[60vh]">
            {filteredExercises.map((ex) => {
              const selected = selectedIds.includes(ex.id)
              return (
                <button
                  key={ex.id}
                  onClick={() => toggleExercise(ex.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors md:p-4 ${
                    selected
                      ? 'border-emerald-500/50 bg-emerald-500/10'
                      : 'border-slate-700/60 bg-slate-800/60 hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs md:h-6 md:w-6 ${
                      selected
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-slate-600 bg-slate-700'
                    }`}
                  >
                    {selected ? '✓' : ''}
                  </span>
                  <span className="text-sm font-medium text-white md:text-base">{ex.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={!name.trim() || selectedIds.length === 0}
          className="w-full rounded-xl bg-emerald-500 py-3.5 font-semibold text-white transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40 md:max-w-md md:py-4 md:text-lg"
        >
          Salvar Treino ({selectedIds.length} exercícios)
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center justify-between">
        <div className="md:hidden">
          <h1 className="text-2xl font-bold text-white">Meus Treinos</h1>
          <p className="text-sm text-slate-400">Monte treinos personalizados</p>
        </div>
        <button
          onClick={startNew}
          className="ml-auto rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-400 md:px-6 md:py-3 md:text-base"
        >
          + Novo Treino
        </button>
      </div>

      {templates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-800/40 p-8 text-center">
          <p className="text-4xl">🏋️</p>
          <p className="mt-3 font-medium text-slate-300">Nenhum treino criado</p>
          <p className="mt-1 text-sm text-slate-500">
            Crie seu primeiro treino selecionando exercícios da biblioteca
          </p>
          <button
            onClick={startNew}
            className="mt-4 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-400"
          >
            Criar Treino
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((template) => (
            <div
              key={template.id}
              className="rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 md:p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-white">{template.name}</h3>
                  <p className="mt-0.5 text-sm text-slate-400">
                    {template.exerciseIds.length} exercícios
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => startEdit(template)}
                    className="rounded-lg bg-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-600"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(template.id)}
                    className="rounded-lg bg-red-500/20 px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-500/30"
                  >
                    Excluir
                  </button>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {template.exerciseIds.slice(0, 5).map((id) => {
                  const ex = getExerciseById(id)
                  return (
                    <span
                      key={id}
                      className="rounded-full bg-slate-700/80 px-2.5 py-0.5 text-xs text-slate-300"
                    >
                      {ex?.name}
                    </span>
                  )
                })}
                {template.exerciseIds.length > 5 && (
                  <span className="rounded-full bg-slate-700/80 px-2.5 py-0.5 text-xs text-slate-400">
                    +{template.exerciseIds.length - 5}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
