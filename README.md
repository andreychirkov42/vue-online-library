# Онлайн-библиотека (Vue 3 + Vue Router)

Учебный проект по ТЗ: «Онлайн-библиотека с Vue.js и Vue Router».

## Реализовано

- Главная страница с приветствием.
- Список книг.
- Фильтрация по категориям.
- Динамический маршрут страницы книги (`/books/:id`).
- Маршрут книг по категории (`/books/category/:category`).
- Форма добавления новой книги.
- Связь компонентов через `props` и `events`.
- Вложенные компоненты (`BooksView -> BookList -> BookItem`).

## Структура

```text
src/
  components/
    AddBook.vue
    BookDetail.vue
    BookItem.vue
    BookList.vue
    CategoryFilter.vue
  views/
    HomeView.vue
    BooksView.vue
    BookDetailView.vue
  router/
    index.js
  data/
    library.js
  App.vue
  main.js
```

## Запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```
