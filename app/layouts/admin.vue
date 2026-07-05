<template>
  <div class="h-screen flex bg-gray-50">

    <!-- SIDEBAR -->
    <aside class="w-64 bg-white border-r p-4 hidden md:block">
      <div class="text-xl font-bold mb-6">
        ⚡ Todo Admin
      </div>

      <nav class="space-y-2">
        <NuxtLink class="nav-item" to="/">Dashboard</NuxtLink>
        <NuxtLink class="nav-item" to="/todos">Todos</NuxtLink>
        <NuxtLink class="nav-item" to="/users">Users</NuxtLink>
        <NuxtLink class="nav-item" to="/settings">Settings</NuxtLink>
      </nav>
    </aside>

    <div class="flex-1 flex flex-col">


      <header class="h-14 bg-white border-b flex items-center justify-between px-4">
        <div class="font-semibold">Admin Dashboard</div>

        <div class="flex items-center gap-3">
          <UInput placeholder="Search..." class="w-64 hidden md:block" />
          <UAvatar src="https://i.pravatar.cc/100" />
        </div>
      </header>

      <main class="p-6 overflow-auto flex-1">
        <slot />
      </main>

    </div>
  </div>
</template>

<style scoped>
.nav-item {
  display: block;
  padding: 8px 12px;
  border-radius: 8px;
  color: #374151;
}
.nav-item:hover {
  background: #f3f4f6;
}
</style>