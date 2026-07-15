import type { Exercise } from '../types'

export const CATEGORIES = [
  { id: 'peitoral', name: 'Peitoral', color: 'bg-red-500' },
  { id: 'costas', name: 'Costas', color: 'bg-blue-500' },
  { id: 'ombros', name: 'Ombros', color: 'bg-amber-500' },
  { id: 'pernas', name: 'Pernas', color: 'bg-green-500' },
  { id: 'bracos', name: 'Braços', color: 'bg-purple-500' },
  { id: 'abdomen', name: 'Abdômen', color: 'bg-cyan-500' },
] as const

export const exercises: Exercise[] = [
  // Peitoral
  { id: 'supino-reto', name: 'Supino Reto', category: 'peitoral', description: 'Barra ou Halteres — foco global no peitoral maior.' },
  { id: 'supino-inclinado', name: 'Supino Inclinado', category: 'peitoral', description: 'Barra ou Halteres — foco na porção superior do peito.' },
  { id: 'supino-declinado', name: 'Supino Declinado', category: 'peitoral', description: 'Barra ou Halteres — foco na porção inferior do peito.' },
  { id: 'crucifixo', name: 'Crucifixo Reto ou Inclinado', category: 'peitoral', description: 'Halteres ou Polia — alongamento e isolamento do peitoral.' },
  { id: 'crossover', name: 'Crossover na Polia', category: 'peitoral', description: 'Alta, Média ou Baixa — variação do ângulo para diferentes fibras.' },
  { id: 'peck-deck', name: 'Peck Deck (Voador)', category: 'peitoral', description: 'Máquina — isolamento com tensão constante.' },
  { id: 'pullover', name: 'Pullover', category: 'peitoral', description: 'Halter ou Polia — expansão da caixa torácica.' },
  { id: 'flexao-bracos', name: 'Flexão de Braços', category: 'peitoral', description: 'Push-up — peso corporal com variações de inclinação.' },
  { id: 'mergulho-paralelas', name: 'Mergulho nas Paralelas', category: 'peitoral', description: 'Tronco inclinado — foco na porção inferior do peitoral.' },

  // Costas
  { id: 'barra-fixa', name: 'Barra Fixa', category: 'costas', description: 'Pronada, Supinada ou Neutra — construtor fundamental de dorsais.' },
  { id: 'puxada-alta', name: 'Puxada Alta na Polia', category: 'costas', description: 'Frente, Triângulo ou Costas — alternativa controlada à barra fixa.' },
  { id: 'remada-curvada', name: 'Remada Curvada', category: 'costas', description: 'Barra ou Halteres — espessura e densidade do meio das costas.' },
  { id: 'remada-serrote', name: 'Remada Serrote', category: 'costas', description: 'Unilateral com Halter — corrige assimetrias.' },
  { id: 'remada-baixa', name: 'Remada Baixa no Cabo', category: 'costas', description: 'Triângulo ou Barra Reta — romboides e trapézio medial.' },
  { id: 'remada-cavalinho', name: 'Remada Cavalinho', category: 'costas', description: 'T-Bar Row — sobrecarga pesada nas costas.' },
  { id: 'crucifixo-invertido', name: 'Crucifixo Invertido', category: 'costas', description: 'Máquina, Halteres ou Polia — posterior dos ombros e alta das costas.' },
  { id: 'levantamento-terra', name: 'Levantamento Terra', category: 'costas', description: 'Deadlift — força global, toda a cadeia posterior.' },
  { id: 'extensao-lombar', name: 'Extensão Lombar', category: 'costas', description: 'Banco Romano — eretores da espinha.' },

  // Ombros
  { id: 'desenvolvimento', name: 'Desenvolvimento', category: 'ombros', description: 'Barra, Halteres ou Máquina — porção anterior e lateral.' },
  { id: 'elevacao-lateral', name: 'Elevação Lateral', category: 'ombros', description: 'Halteres ou Polia — alargar os ombros (porção lateral).' },
  { id: 'elevacao-frontal', name: 'Elevação Frontal', category: 'ombros', description: 'Halteres, Barra ou Anilha — porção anterior.' },
  { id: 'remada-alta', name: 'Remada Alta', category: 'ombros', description: 'Barra ou Polia — deltoide lateral e trapézio.' },
  { id: 'face-pull', name: 'Face Pull', category: 'ombros', description: 'Polia com Corda — saúde do manguito rotador e deltoide posterior.' },
  { id: 'encolhimento', name: 'Encolhimento', category: 'ombros', description: 'Barra ou Halteres — trapézio superior.' },

  // Pernas - Quadríceps e Glúteos
  { id: 'agachamento-livre', name: 'Agachamento Livre', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: 'Costas ou Frente — o rei dos exercícios de perna.' },
  { id: 'leg-press', name: 'Leg Press', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: '45º ou Horizontal — força com menos estresse na lombar.' },
  { id: 'agachamento-hack', name: 'Agachamento Hack', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: 'Máquina — isolamento pesado para quadríceps.' },
  { id: 'avanco-afundo', name: 'Avanço / Afundo', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: 'Dumbbell Lunges — trabalho unilateral para quadríceps e glúteos.' },
  { id: 'agachamento-bulgaro', name: 'Agachamento Búlgaro', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: 'Bulgarian Split Squat — equilíbrio, glúteos e quadríceps.' },
  { id: 'cadeira-extensora', name: 'Cadeira Extensora', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: 'Isolamento puro para o quadríceps.' },
  { id: 'cadeira-abdutora', name: 'Cadeira Abdutora', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: 'Glúteos médio e mínimo (lateral do quadril).' },
  { id: 'elevacao-pelvica', name: 'Elevação Pélvica', category: 'pernas', subcategory: 'Quadríceps e Glúteos', description: 'Hip Thrust — hipertrofia isolada do glúteo máximo.' },

  // Pernas - Posterior
  { id: 'stiff', name: 'Stiff', category: 'pernas', subcategory: 'Posterior de Coxa', description: 'Pernas estendidas com Barra/Halteres — alongamento profundo.' },
  { id: 'rdl', name: 'Levantamento Terra Romeno', category: 'pernas', subcategory: 'Posterior de Coxa', description: 'RDL — leve flexão de joelhos, permite mais carga.' },
  { id: 'mesa-flexora', name: 'Mesa Flexora', category: 'pernas', subcategory: 'Posterior de Coxa', description: 'Deitado — isolamento focado na contração.' },
  { id: 'cadeira-flexora', name: 'Cadeira Flexora', category: 'pernas', subcategory: 'Posterior de Coxa', description: 'Sentado — posterior em posição mais alongada.' },

  // Pernas - Panturrilhas
  { id: 'panturrilha-pe', name: 'Panturrilha em Pé', category: 'pernas', subcategory: 'Panturrilhas', description: 'Máquina ou Livre — músculo gastrocnêmio.' },
  { id: 'panturrilha-sentado', name: 'Panturrilha Sentado', category: 'pernas', subcategory: 'Panturrilhas', description: 'Máquina — músculo sóleo.' },
  { id: 'panturrilha-leg-press', name: 'Panturrilha no Leg Press', category: 'pernas', subcategory: 'Panturrilhas', description: 'Alternativa segura para cargas muito altas.' },

  // Braços - Bíceps
  { id: 'rosca-direta', name: 'Rosca Direta', category: 'bracos', subcategory: 'Bíceps', description: 'Barra Reta ou W — construtor de massa principal.' },
  { id: 'rosca-alternada', name: 'Rosca Alternada com Halteres', category: 'bracos', subcategory: 'Bíceps', description: 'Rotação (supinação) natural do punho.' },
  { id: 'rosca-scott', name: 'Rosca Scott', category: 'bracos', subcategory: 'Bíceps', description: 'Máquina ou Barra W — isola as cabeças do bíceps.' },
  { id: 'rosca-inclinada', name: 'Rosca Inclinada com Halteres', category: 'bracos', subcategory: 'Bíceps', description: 'No banco — cabeça longa em alongamento máximo.' },
  { id: 'rosca-concentrada', name: 'Rosca Concentrada', category: 'bracos', subcategory: 'Bíceps', description: 'Foco no pico de contração.' },

  // Braços - Tríceps
  { id: 'triceps-testa', name: 'Tríceps Testa', category: 'bracos', subcategory: 'Tríceps', description: 'Barra W ou Halteres — cabeça longa do tríceps.' },
  { id: 'triceps-polia', name: 'Tríceps na Polia', category: 'bracos', subcategory: 'Tríceps', description: 'Corda, Barra Reta ou V — tensão constante.' },
  { id: 'triceps-frances', name: 'Tríceps Francês', category: 'bracos', subcategory: 'Tríceps', description: 'Halter ou Polia por trás da cabeça — alongamento extremo.' },
  { id: 'mergulho-banco', name: 'Mergulho', category: 'bracos', subcategory: 'Tríceps', description: 'Banco ou Máquina — força multiarticular para tríceps.' },
  { id: 'triceps-coice', name: 'Tríceps Coice', category: 'bracos', subcategory: 'Tríceps', description: 'Kickback na Polia ou Halter — contração final.' },

  // Braços - Antebraços
  { id: 'rosca-inversa', name: 'Rosca Inversa', category: 'bracos', subcategory: 'Antebraços', description: 'Barra ou Polia — músculo braquiorradial.' },
  { id: 'rosca-martelo', name: 'Rosca Martelo', category: 'bracos', subcategory: 'Antebraços', description: 'Halteres ou Corda — bíceps braquial e braquiorradial.' },
  { id: 'flexao-punho', name: 'Flexão de Punho', category: 'bracos', subcategory: 'Antebraços', description: 'Barra ou Halteres — flexores do antebraço.' },
  { id: 'extensao-punho', name: 'Extensão de Punho', category: 'bracos', subcategory: 'Antebraços', description: 'Barra ou Halteres — extensores do antebraço.' },

  // Abdômen
  { id: 'abdominal-tradicional', name: 'Abdominal Tradicional', category: 'abdomen', description: 'Crunch — flexão básica da coluna.' },
  { id: 'abdominal-polia', name: 'Abdominal na Polia', category: 'abdomen', description: 'Cable Crunch — progressão de carga facilmente.' },
  { id: 'elevacao-pernas', name: 'Elevação de Pernas', category: 'abdomen', description: 'Hanging Leg Raise ou no Chão — porção infra-abdominal.' },
  { id: 'abdominal-obliquo', name: 'Abdominal Oblíquo', category: 'abdomen', description: 'Russian Twist ou Bicicleta — laterais (rotação).' },
  { id: 'prancha', name: 'Prancha Isométrica', category: 'abdomen', description: 'Plank — fortalecimento do transverso do abdômen.' },
  { id: 'ab-wheel', name: 'Ab Wheel Rollout', category: 'abdomen', description: 'Roda Abdominal — tensão de todo o core frontal.' },
]

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find((e) => e.id === id)
}

export function getExercisesByCategory(category: string): Exercise[] {
  return exercises.filter((e) => e.category === category)
}

export function getCategoryInfo(categoryId: string) {
  return CATEGORIES.find((c) => c.id === categoryId)
}
