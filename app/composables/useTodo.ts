export interface Todo {
  _id: string
  title: string
  completed: boolean
  createdAt?: string
  updatedAt?: string
}

export const useTodo = () => {
  const todos = useState<Todo[]>('todos', () => [])
  const loading = ref(false)

  // GLOBAL STATE (sync toàn app)
  const keyword = useState('keyword', () => '')
  const filter = useState<'all' | 'active' | 'done'>('filter', () => 'all')

  const hasInit = useState('todos_init', () => false)

  // GET TODOS
  const getTodos = async () => {
    loading.value = true

    try {
      const res: any = await $fetch('/api/todos', {
        query: {
          keyword: keyword.value,
          filter: filter.value
        }
      })

      todos.value = res?.data ?? res ?? []
    } catch (err) {
      console.error('getTodos error:', err)
      todos.value = []
    } finally {
      loading.value = false
    }
  }

  // INIT
  const init = async () => {
    if (hasInit.value) return
    hasInit.value = true
    await getTodos()
  }

  // CREATE
  const createTodo = async (title: string) => {
    await $fetch('/api/todos', {
      method: 'POST',
      body: { title }
    })

    await getTodos()
  }

  // UPDATE
  const updateTodo = async (
    id: string,
    title: string,
    completed: boolean
  ) => {
    await $fetch('/api/todos/update', {
      method: 'POST',
      body: { id, title, completed }
    })

    await getTodos()
  }

  // DELETE ONE
  const deleteTodo = async (id: string) => {
    await $fetch('/api/todos/delete', {
      method: 'POST',
      body: { id }
    })

    await getTodos()
  }

  // DELETE MANY (FIXED)
  const deleteMany = async (ids: string[]) => {
    if (!ids.length) return

    await $fetch('/api/todos/delete-many', {
      method: 'POST',
      body: { ids }
    })

    await getTodos()
  }

  return {
    todos,
    loading,
    keyword,
    filter,
    getTodos,
    init,
    createTodo,
    updateTodo,
    deleteTodo,
    deleteMany
  }
}