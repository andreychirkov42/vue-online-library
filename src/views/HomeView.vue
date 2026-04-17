<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="panel home-view">
    <h2>Добро пожаловать в Онлайн-библиотеку</h2>
    <p>Выберите интересующую книгу или добавьте новую.</p>

    <RouterLink class="cta-link" to="/books">
      Перейти к списку книг
    </RouterLink>
  </section>
</template>
