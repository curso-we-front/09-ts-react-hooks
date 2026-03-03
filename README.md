# 09 — React + TypeScript: Hooks Tipados

## Objetivo

Tipar correctamente los hooks de React: `useState`, `useReducer`, `useRef` y `useContext` con TypeScript.

## Tareas

### Tarea 1 — useState con tipos (`src/hooks/useArticles.ts`)
```ts
// useState infiere el tipo, pero a veces hay que ayudarle:
const [articles, setArticles] = useState<Article[]>([])
const [selected, setSelected] = useState<Article | null>(null)
const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle')
```
Crea un custom hook `useArticles()` que gestione el estado de una lista de artículos en memoria.

### Tarea 2 — useReducer tipado (`src/hooks/useArticleReducer.ts`)
```ts
type ArticleAction =
  | { type: 'SET_ARTICLES'; payload: Article[] }
  | { type: 'ADD_ARTICLE'; payload: Article }
  | { type: 'REMOVE_ARTICLE'; payload: number }  // id
  | { type: 'TOGGLE_PUBLISHED'; payload: number } // id

interface ArticleState {
  articles: Article[]
  loading: boolean
  error: string | null
}

function articleReducer(state: ArticleState, action: ArticleAction): ArticleState {
  // TypeScript hace exhaustiveness checking:
  // si no manejas un caso, da warning
}
```

### Tarea 3 — useRef tipado (`src/components/SearchInput.tsx`)
```ts
// Para elementos DOM:
const inputRef = useRef<HTMLInputElement>(null)
// inputRef.current puede ser null antes del mount — TS te obliga a comprobarlo

// Para valores mutables (sin re-render):
const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
```
Crea un `SearchInput` con debounce que use `useRef` para el timer.

### Tarea 4 — useContext tipado (`src/context/AuthContext.tsx`)
```ts
interface AuthContextValue {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextValue | null>(null)

// Hook que garantiza que el contexto no es null:
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
```

## Estructura esperada

```
09-ts-react-hooks/
├── src/
│   ├── hooks/
│   │   ├── useArticles.ts
│   │   └── useArticleReducer.ts
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── components/
│   │   └── SearchInput.tsx
│   └── types/
│       └── article.ts
├── tsconfig.json
└── package.json
```

## Criterios de evaluación

- [ ] `useState<Article | null>(null)` — TS sabe que puede ser null y te obliga a comprobarlo
- [ ] El reducer tiene exhaustive checking (si añades un action type sin manejarlo, warning)
- [ ] `useRef<HTMLInputElement>(null).current` — TS sabe que puede ser null antes del mount
- [ ] `useAuth()` nunca devuelve null — lanza error si se usa fuera del provider
