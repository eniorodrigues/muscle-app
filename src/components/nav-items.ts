import type { Tab } from '../types'

export const NAV_ITEMS: { id: Tab; label: string; icon: string; description: string }[] = [
  { id: 'exercises', label: 'Exercícios', icon: '📋', description: 'Biblioteca completa' },
  { id: 'build', label: 'Montar Treino', icon: '🏗️', description: 'Criar treinos' },
  { id: 'today', label: 'Treino do Dia', icon: '💪', description: 'Registrar séries' },
  { id: 'history', label: 'Histórico', icon: '📅', description: 'Treinos passados' },
]
