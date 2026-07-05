<template>
  <div class="space-y-3">
    <UCard v-for="i in 5" :key="i">
      <USkeleton class="h-6 w-full" />
    </UCard>
  </div>
</template>