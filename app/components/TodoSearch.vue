<template>
  <UCard class="mb-4">
    <div class="flex gap-3">
      <UInput
        v-model="keyword"
        placeholder="Tìm kiếm..."
        size="lg"
        class="flex-1"
        :ui="{
          base: 'h-11 rounded-xl shadow-md border-gray-300 focus:ring-2 focus:ring-green-500 transition-all duration-200',
        }"
      />

      <USelect v-model="filter" :options="options" />

      <UButton @click="refresh" color="primary"> Refresh </UButton>
    </div>
  </UCard>
</template>

<script setup lang="ts">
const { keyword, filter, getTodos } = useTodo();

const options = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Done", value: "done" },
];

// debounce tránh gọi API liên tục
let timer: any;

watch([keyword, filter], () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    getTodos();
  }, 300);
});

const refresh = () => getTodos();
</script>
