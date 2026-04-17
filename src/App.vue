<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <h1>Онлайн-библиотека</h1>
      <nav>
        <RouterLink to="/">Главная</RouterLink>
        <RouterLink to="/books">Список книг</RouterLink>
      </nav>
    </header>

    <main class="app-content">
      <RouterView />
    </main>
  </div>
</template>
