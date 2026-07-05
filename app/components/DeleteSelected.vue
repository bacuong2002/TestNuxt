<template>
  <div class="flex justify-between items-center mb-3">

    <div class="text-sm text-gray-500">
      Selected: {{ count }}
    </div>

    <UButton
      color="red"
      :disabled="count === 0"
      @click="handleDelete"
    >
      🗑 Xóa
    </UButton>

  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  selectedMap: Record<string, boolean>
}>()

const { deleteMany } = useTodo()

const count = computed(() =>
  Object.values(props.selectedMap ?? {}).filter(Boolean).length
)

const handleDelete = async () => {
  const ids = Object.entries(props.selectedMap ?? {})
    .filter(([, v]) => v)
    .map(([id]) => id)

  if (!ids.length) return

  if (!confirm('Bạn có chắc muốn xoá?')) return

  await deleteMany(ids)

  // reset checkbox
  Object.keys(props.selectedMap).forEach(k => {
    props.selectedMap[k] = false
  })
}
</script>