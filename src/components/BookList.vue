<script setup>
import BookItem from './BookItem.vue'

defineProps({
  books: {
    type: Array,
    default: () => []
  }
})
</script>

<template>
  <section class="panel">
    <h2>Список книг</h2>

    <p v-if="books.length === 0" class="empty-list">
      По текущему фильтру книги не найдены.
    </p>

    <ul v-else class="book-list">
      <BookItem v-for="book in books" :key="book.id" :book="book" />
    </ul>
  </section>
</template>
