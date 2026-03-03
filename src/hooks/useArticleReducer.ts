import { useReducer } from 'react'

export interface Article {
  id: number
  title: string
  content: string
  author: string
  published: boolean
  createdAt: Date
}

// Tarea 2: Discriminated union para las acciones.
// Cada action tiene un type específico — TS puede hacer narrowing exacto.
export type ArticleAction =
  | { type: 'SET_ARTICLES'; payload: Article[] }
  | { type: 'ADD_ARTICLE'; payload: Article }
  | { type: 'REMOVE_ARTICLE'; payload: number }
  | { type: 'TOGGLE_PUBLISHED'; payload: number }

export interface ArticleState {
  articles: Article[]
  loading: boolean
  error: string | null
}

const initialState: ArticleState = {
  articles: [],
  loading: false,
  error: null,
}

/**
 * Reducer tipado.
 * TypeScript verifica que el switch cubre todos los casos de ArticleAction.
 * Si añades un nuevo tipo de acción sin manejarlo aquí, el compilador avisa.
 */
export function articleReducer(state: ArticleState, action: ArticleAction): ArticleState {
  switch (action.type) {
    case 'SET_ARTICLES':
      // TODO
      return state
    case 'ADD_ARTICLE':
      // TODO
      return state
    case 'REMOVE_ARTICLE':
      // TODO: filtra por action.payload (es el id)
      return state
    case 'TOGGLE_PUBLISHED':
      // TODO: cambia published del artículo con ese id
      return state
    default:
      // Este caso nunca debería ocurrir si el union type es exhaustivo
      // El truco del never: si llegas aquí, TS lanza error de compilación
      const _exhaustive: never = action
      return state
  }
}

export function useArticleReducer() {
  return useReducer(articleReducer, initialState)
}
