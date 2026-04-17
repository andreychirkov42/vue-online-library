<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  book: {
    type: Object,
    required: true
  }
})

const shortDescription = computed(() => {
  const text = props.book.description
  if (text.length <= 120) {
    return text
  }

  return `${text.slice(0, 120)}...`
})
</script>

<template>
  <li class="book-item">
    <article>
      <h3>{{ book.title }}</h3>
      <p class="book-meta">{{ book.author }} • {{ book.category }}</p>
      <p>{{ shortDescription }}</p>
      <RouterLink class="book-link" :to="`/books/${book.id}`">
        Подробнее
      </RouterLink>
    </article>
  </li>
</template>
