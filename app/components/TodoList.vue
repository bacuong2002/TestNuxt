<template>
  <div class="space-y-2">

    <div
      v-for="todo in todos"
      :key="todo._id"
      class="flex items-center gap-3 p-3 border rounded hover:shadow transition"
    >

      <input
        type="checkbox"
        :checked="model[todo._id] === true"
        @change="toggle(todo._id, $event)"
      />

      <input
        v-model="todo.title"
        class="flex-1 border px-2 py-1 rounded"
        :class="{ 'line-through text-gray-400': todo.completed }"
      />

      <span class="text-xs px-2 py-1 rounded bg-gray-200">
        {{ todo.completed ? 'Done' : 'Active' }}
      </span>

      <button
        class="px-2 py-1 text-xs bg-blue-500 text-white rounded"
        @click="toggleDone(todo)"
      >
        Toggle
      </button>

      <button
        class="px-2 py-1 text-xs bg-green-500 text-white rounded"
        @click="save(todo)"
      >
        Sửa
      </button>

      <button
        class="px-2 py-1 text-xs bg-red-500 text-white rounded"
        @click="remove(todo._id)"
      >
        Xoá
      </button>

    </div>

  </div>
</template>

<script setup lang="ts">
const { todos, updateTodo, deleteTodo } = useTodo()

const model = defineModel<Record<string, boolean>>('selectedMap', {
  default: () => ({})
})

// checkbox select
const toggle = (id: string, e: Event) => {
  model.value[id] = (e.target as HTMLInputElement).checked
}

// SỬA TODO
const save = async (todo: any) => {
  await updateTodo(todo._id, todo.title, todo.completed)
}

// TOGGLE DONE
const toggleDone = async (todo: any) => {
  todo.completed = !todo.completed
  await updateTodo(todo._id, todo.title, todo.completed)
}

// XOÁ THEO ID
const remove = async (id: string) => {
  if (!confirm('Delete this todo?')) return
  await deleteTodo(id)
}
</script>