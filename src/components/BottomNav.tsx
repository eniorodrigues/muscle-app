import type { Tab } from '../types'
import { NAV_ITEMS } from './nav-items'

interface BottomNavProps {
  active: Tab
  onChange: (tab: Tab) => void
}

export default function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-700/50 bg-slate-900/95 backdrop-blur-lg md:hidden safe-bottom">
      <div className="flex items-stretch justify-around px-1 py-1">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id
          const shortLabel = item.id === 'build' ? 'Montar' : item.id === 'today' ? 'Treino' : item.label.split(' ')[0]
          return (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`flex min-h-[56px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-2 transition-all active:scale-95 ${
                isActive ? 'text-emerald-400' : 'text-slate-400'
              }`}
            >
              <span className="text-[22px] leading-none">{item.icon}</span>
              <span className={`text-[10px] font-medium leading-tight ${isActive ? 'text-emerald-400' : ''}`}>
                {shortLabel}
              </span>
              {isActive && <span className="h-0.5 w-5 rounded-full bg-emerald-400" />}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
