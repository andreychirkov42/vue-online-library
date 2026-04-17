<script setup>
import { reactive } from 'vue'

defineProps({
  categories: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['add-book'])

const form = reactive({
  title: '',
  author: '',
  category: '',
  description: ''
})

function resetForm() {
  form.title = ''
  form.author = ''
  form.category = ''
  form.description = ''
}

function onSubmit() {
  const book = {
    title: form.title.trim(),
    author: form.author.trim(),
    category: form.category.trim(),
    description: form.description.trim()
  }

  emit('add-book', book)
  resetForm()
}
</script>

<template>
  <section class="panel">
    <h2>Добавление новой книги</h2>

    <form class="book-form" @submit.prevent="onSubmit">
      <label>
        Название
        <input
          v-model.trim="form.title"
          type="text"
          required
          maxlength="120"
          placeholder="Например, Гарри Поттер"
        >
      </label>

      <label>
        Автор
        <input
          v-model.trim="form.author"
          type="text"
          required
          maxlength="100"
          placeholder="Например, Джоан Роулинг"
        >
      </label>

      <label>
        Категория
        <input
          v-model.trim="form.category"
          type="text"
          list="category-options"
          required
          maxlength="60"
          placeholder="Например, Фэнтези"
        >
      </label>
      <datalist id="category-options">
        <option v-for="category in categories" :key="category" :value="category" />
      </datalist>

      <label>
        Описание
        <textarea
          v-model.trim="form.description"
          rows="3"
          required
          maxlength="500"
          placeholder="Коротко опишите книгу"
        />
      </label>

      <button type="submit">Добавить книгу</button>
    </form>
  </section>
</template>
