<script setup>
defineProps({
  book: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article class="panel book-detail">
    <h2>{{ book.title }}</h2>
    <p><strong>Автор:</strong> {{ book.author }}</p>
    <p><strong>Категория:</strong> {{ book.category }}</p>
    <p class="book-description">{{ book.description }}</p>
  </article>
</template>
