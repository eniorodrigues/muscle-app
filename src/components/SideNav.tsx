import type { Tab } from '../types'
import { NAV_ITEMS } from './nav-items'

interface SideNavProps {
  active: Tab
  onChange: (tab: Tab) => void
}

export default function SideNav({ active, onChange }: SideNavProps) {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r border-slate-700/50 bg-slate-900/95 backdrop-blur-lg md:flex lg:w-72">
      <div className="flex items-center gap-3 border-b border-slate-700/50 px-6 py-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-xl font-bold text-white">
          M
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Muscle</h1>
          <p className="text-xs text-slate-400">Seu diário de treinos</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-6">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all ${
                isActive
                  ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className={`text-sm font-semibold ${isActive ? 'text-emerald-400' : 'text-white'}`}>
                  {item.label}
                </p>
                <p className="text-xs text-slate-500">{item.description}</p>
              </div>
            </button>
          )
        })}
      </nav>

      <div className="border-t border-slate-700/50 px-6 py-4">
        <p className="text-xs text-slate-500">62 exercícios · 6 grupos musculares</p>
      </div>
    </aside>
  )
}
