<script setup>
defineProps({
  categories: {
    type: Array,
    required: true
  },
  selectedCategory: {
    type: String,
    default: 'Все категории'
  }
})

const emit = defineEmits(['change-category'])

function onCategoryChange(event) {
  emit('change-category', event.target.value)
}
</script>

<template>
  <section class="panel">
    <h2>Фильтрация книг по категориям</h2>

    <label class="filter-label" for="category-filter">Категория</label>
    <select
      id="category-filter"
      :value="selectedCategory"
      @change="onCategoryChange"
    >
      <option
        v-for="category in categories"
        :key="category"
        :value="category"
      >
        {{ category }}
      </option>
    </select>
  </section>
</template>
