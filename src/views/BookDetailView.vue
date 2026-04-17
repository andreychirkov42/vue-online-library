<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BookDetail from '../components/BookDetail.vue'
import { useLibrary } from '../data/library'

const props = defineProps({
  id: {
    type: [Number, String],
    default: ''
  }
})

const route = useRoute()
const { getBookById } = useLibrary()

const currentBookId = computed(() => props.id || route.params.id)
const currentBook = computed(() => getBookById(currentBookId.value))
</script>

<template>
  <section class="detail-view">
    <BookDetail v-if="currentBook" :book="currentBook" />

    <div v-else class="panel">
      <h2>Книга не найдена</h2>
      <p>Возможно, ссылка устарела или книга была удалена.</p>
    </div>

    <RouterLink class="back-link" to="/books">
      Вернуться к списку книг
    </RouterLink>
  </section>
</template>
