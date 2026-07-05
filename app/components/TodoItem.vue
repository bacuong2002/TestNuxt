<template>
  <UCard class="mb-2 hover:shadow-lg transition">

    <div class="flex items-center gap-3">

      <!-- SELECT -->
      <UCheckbox v-model="checkedProxy" />

      <!-- TITLE -->
      <div class="flex-1">
        <UInput
          v-model="localTitle"
          :class="localCompleted ? 'line-through text-gray-400' : ''"
        />
      </div>

      <!-- STATUS -->
      <UBadge :color="localCompleted ? 'green' : 'gray'">
        {{ localCompleted ? 'Done' : 'Active' }}
      </UBadge>

      <!-- TOGGLE DONE -->
      <UButton
        size="xs"
        color="blue"
        @click="toggleDone"
      >
        Done
      </UButton>

      <!-- SAVE (SỬA) -->
      <UButton
        size="xs"
        color="green"
        @click="save"
      >
        Sửa
      </UButton>

      <!-- DELETE -->
      <UButton
        size="xs"
        color="red"
        @click="confirmDelete"
      >
        Xoá
      </UButton>

    </div>

  </UCard>
</template>

<script setup lang="ts">
const props = defineProps<{
  todo: {
    _id: string
    title: string
    completed: boolean
  }
  checked: boolean
}>()

const emit = defineEmits(['update:checked'])

const { updateTodo, deleteTodo } = useTodo()

// LOCAL STATE
const localTitle = ref(props.todo.title)
const localCompleted = ref(props.todo.completed)

// checkbox sync
const checkedProxy = computed({
  get: () => props.checked,
  set: (val) => emit('update:checked', val)
})

// SỬA (SAVE)
const save = async () => {
  await updateTodo(
    props.todo._id,
    localTitle.value,
    localCompleted.value
  )
}

// TOGGLE DONE
const toggleDone = async () => {
  localCompleted.value = !localCompleted.value

  await updateTodo(
    props.todo._id,
    localTitle.value,
    localCompleted.value
  )
}

// XOÁ THEO ID
const confirmDelete = async () => {
  if (!confirm('Bạn có chắc muốn xoá todo này?')) return

  await deleteTodo(props.todo._id)
}
</script>