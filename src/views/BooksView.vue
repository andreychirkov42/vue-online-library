<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AddBook from '../components/AddBook.vue'
import BookList from '../components/BookList.vue'
import CategoryFilter from '../components/CategoryFilter.vue'
import { useLibrary } from '../data/library'

const route = useRoute()
const router = useRouter()

const { books, categories, addBook } = useLibrary()

const selectedCategory = computed(() => {
  const category = route.params.category
  return typeof category === 'string' ? category : 'Все категории'
})

const categoryOptions = computed(() => {
  const options = ['Все категории', ...categories.value]

  if (
    selectedCategory.value !== 'Все категории' &&
    !options.includes(selectedCategory.value)
  ) {
    return [...options, selectedCategory.value]
  }

  return options
})

const filteredBooks = computed(() => {
  if (selectedCategory.value === 'Все категории') {
    return books.value
  }

  return books.value.filter((book) => book.category === selectedCategory.value)
})

function onCategoryChange(category) {
  if (category === 'Все категории') {
    router.push({ name: 'books' })
    return
  }

  router.push({
    name: 'books-by-category',
    params: { category }
  })
}

function onAddBook(bookPayload) {
  const createdBook = addBook(bookPayload)

  if (
    selectedCategory.value !== 'Все категории' &&
    selectedCategory.value !== createdBook.category
  ) {
    router.push({ name: 'books' })
  }
}
</script>

<template>
  <section class="books-view">
    <CategoryFilter
      :categories="categoryOptions"
      :selected-category="selectedCategory"
      @change-category="onCategoryChange"
    />

    <AddBook :categories="categories" @add-book="onAddBook" />

    <BookList :books="filteredBooks" />
  </section>
</template>
