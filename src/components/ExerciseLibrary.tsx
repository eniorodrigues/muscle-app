import { useState, useMemo } from 'react'
import { exercises, CATEGORIES, getCategoryInfo } from '../data/exercises'

export default function ExerciseLibrary() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    let list = exercises
    if (activeCategory) {
      list = list.filter((e) => e.category === activeCategory)
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.subcategory?.toLowerCase().includes(q)
      )
    }
    return list
  }, [search, activeCategory])

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>()
    for (const ex of filtered) {
      const key = ex.subcategory ? `${ex.category}::${ex.subcategory}` : ex.category
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(ex)
    }
    return map
  }, [filtered])

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="md:hidden">
        <h1 className="text-2xl font-bold text-white">Biblioteca</h1>
        <p className="text-sm text-slate-400">{exercises.length} exercícios disponíveis</p>
      </div>

      <div className="hidden text-sm text-slate-400 md:block">
        {exercises.length} exercícios disponíveis em {CATEGORIES.length} grupos musculares
      </div>

      <input
        type="search"
        placeholder="Buscar exercício..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 md:py-3.5 md:text-lg lg:max-w-xl"
      />

      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none md:flex-wrap md:overflow-visible">
        <button
          onClick={() => setActiveCategory(null)}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            !activeCategory
              ? 'bg-emerald-500 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Todos
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id === activeCategory ? null : cat.id)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeCategory === cat.id
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {Array.from(grouped.entries()).map(([key, items]) => {
          const [catId, subcat] = key.includes('::') ? key.split('::') : [key, null]
          const catInfo = getCategoryInfo(catId)
          return (
            <section key={key}>
              <div className="mb-3 flex items-center gap-2">
                <span className={`h-3 w-3 rounded-full ${catInfo?.color ?? 'bg-slate-500'}`} />
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
                  {catInfo?.name}
                  {subcat && <span className="text-slate-500"> · {subcat}</span>}
                </h2>
                <span className="text-xs text-slate-500">({items.length})</span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {items.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => setExpandedId(expandedId === ex.id ? null : ex.id)}
                    className="w-full rounded-xl border border-slate-700/60 bg-slate-800/60 p-4 text-left transition-colors hover:border-slate-600 hover:bg-slate-800 md:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-white md:text-base">{ex.name}</span>
                      <span className="shrink-0 text-slate-500">{expandedId === ex.id ? '▲' : '▼'}</span>
                    </div>
                    {expandedId === ex.id && (
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{ex.description}</p>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-slate-500">Nenhum exercício encontrado.</p>
      )}
    </div>
  )
}
