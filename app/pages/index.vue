<template>
  <div class="p-4 space-y-6">

    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">

      <UCard class="rounded-xl shadow-sm bg-white dark:bg-gray-900">
        <div class="text-gray-500 text-sm">Tổng công việc</div>
        <div class="text-2xl font-bold">{{ stats.total }}</div>
      </UCard>

      <UCard class="rounded-xl shadow-sm bg-white dark:bg-gray-900">
        <div class="text-gray-500 text-sm">Đã hoàn thành</div>
        <div class="text-2xl font-bold text-green-500">{{ stats.done }}</div>
      </UCard>

      <UCard class="rounded-xl shadow-sm bg-white dark:bg-gray-900">
        <div class="text-gray-500 text-sm">Đang thực hiện</div>
        <div class="text-2xl font-bold text-blue-500">{{ stats.active }}</div>
      </UCard>

      <UCard class="rounded-xl shadow-sm bg-white dark:bg-gray-900">
        <div class="text-gray-500 text-sm">Đã xóa</div>
        <div class="text-2xl font-bold text-red-500">{{ stats.deleted }}</div>
      </UCard>

    </div>

    <UCard class="rounded-xl shadow-sm bg-white dark:bg-gray-900 p-4">

      <div class="flex justify-between items-center mb-4">
        <h2 class="font-semibold text-lg">Quản lý công việc</h2>
      </div>

      <div class="flex flex-col md:flex-row gap-3 mb-4">

        <div class="flex-1">
          <TodoForm />
        </div>


        <div class="flex-1">
          <TodoSearch />
        </div>

      </div>

      <DeleteSelected :selectedMap="selectedMap" />

      <div class="mt-4">
        <TodoList
          v-model:selectedMap="selectedMap"
        />
      </div>

      <div class="flex justify-center mt-6">
        <UPagination
          v-model="page"
          :page-count="totalPages"
        />
      </div>

    </UCard>

  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'

const { todos, init } = useTodo()

const page = ref(1)
const totalPages = ref(1)

const selectedMap = ref<Record<string, boolean>>({})

onMounted(async () => {
  await init()
})

const stats = computed(() => ({
  total: todos.value.length,
  done: todos.value.filter(t => t.completed).length,
  active: todos.value.filter(t => !t.completed).length,
  deleted: 0
}))
</script>