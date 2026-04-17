import { computed, ref } from 'vue'

const STORAGE_KEY = 'online-library-books'

const defaultBooks = [
  {
    id: 1,
    title: '1984',
    author: 'Джордж Оруэлл',
    category: 'Антиутопия',
    description:
      'Роман о тоталитарном обществе, где каждая мысль контролируется, а свобода почти уничтожена.'
  },
  {
    id: 2,
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    category: 'Классика',
    description:
      'Мистическая история о любви, выборе и добре со знаменитой сатирой на московскую действительность.'
  },
  {
    id: 3,
    title: 'Чистый код',
    author: 'Роберт Мартин',
    category: 'IT',
    description:
      'Практическое руководство по написанию понятного, поддерживаемого и качественного кода.'
  },
  {
    id: 4,
    title: 'Марсианин',
    author: 'Энди Вейер',
    category: 'Фантастика',
    description:
      'История астронавта, который выживает на Марсе с помощью науки, дисциплины и чувства юмора.'
  }
]

const books = ref(loadBooks())

const categories = computed(() => {
  const items = books.value.map((book) => book.category)
  return Array.from(new Set(items)).sort((a, b) => a.localeCompare(b, 'ru'))
})

function loadBooks() {
  if (typeof window === 'undefined') {
    return defaultBooks
  }

  const rawBooks = window.localStorage.getItem(STORAGE_KEY)
  if (!rawBooks) {
    return defaultBooks
  }

  try {
    const parsedBooks = JSON.parse(rawBooks)
    if (Array.isArray(parsedBooks)) {
      return parsedBooks
    }
  } catch (error) {
    console.warn('Не удалось прочитать книги из localStorage:', error)
  }

  return defaultBooks
}

function saveBooks() {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(books.value))
}

function addBook(bookPayload) {
  const maxId = books.value.reduce((max, item) => {
    const id = Number(item.id)
    return id > max ? id : max
  }, 0)

  const newBook = {
    id: maxId + 1,
    ...bookPayload
  }

  books.value = [newBook, ...books.value]
  saveBooks()

  return newBook
}

function getBookById(id) {
  return books.value.find((book) => String(book.id) === String(id))
}

export function useLibrary() {
  return {
    books,
    categories,
    addBook,
    getBookById
  }
}
