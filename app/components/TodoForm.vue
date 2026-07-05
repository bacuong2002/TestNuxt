<template>
  <UCard class="mb-4">
    <div class="flex gap-3 items-center">

      <UInput
        v-model="title"
        placeholder="Nhập công việc mới..."
        size="lg"
        class="flex-1"
        :ui="{
          base: 'h-11 rounded-xl shadow-md border-gray-300 focus:ring-2 focus:ring-green-500 transition-all duration-200'
        }"
        @keyup.enter="handleAdd"
      />

      <UButton
        class="h-11 rounded-xl bg-green-600 hover:bg-green-700 text-white px-6 font-semibold shadow-md hover:shadow-lg transition-all duration-200 active:scale-95"
        @click="handleAdd"
        :loading="loading"
      >
        Thêm
      </UButton>

    </div>
  </UCard>
</template>

<script setup lang="ts">
const title = ref('')
const loading = ref(false)

const { createTodo } = useTodo()

const handleAdd = async () => {
  if (!title.value.trim()) return

  loading.value = true
  try {
    await createTodo(title.value)
    title.value = ''
  } finally {
    loading.value = false
  }
}
</script>