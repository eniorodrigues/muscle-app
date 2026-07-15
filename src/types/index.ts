export interface Exercise {
  id: string
  name: string
  category: string
  subcategory?: string
  description: string
}

export interface WorkoutTemplate {
  id: string
  name: string
  exerciseIds: string[]
  createdAt: string
}

export interface WorkoutSet {
  reps: number
  weight: number
  completed: boolean
}

export interface WorkoutExerciseEntry {
  exerciseId: string
  sets: WorkoutSet[]
  notes?: string
}

export interface WorkoutSession {
  id: string
  date: string
  templateId: string
  templateName: string
  exercises: WorkoutExerciseEntry[]
  startedAt: string
  completedAt?: string
}

export type Tab = 'exercises' | 'build' | 'today' | 'history'
