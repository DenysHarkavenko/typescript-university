# Практична робота №5 - Generic типи в TypeScript

## Тема
Розробка базових компонентів інтернет-магазину з використанням Generic типів у TypeScript

## Мета
- Вивчити основи generic типів в TypeScript
- Створити типобезпечні функції для роботи з даними
- Застосувати generics на практичному прикладі

## Структура проекту

📄 **[src/shop-system.ts](./src/shop-system.ts)** - головний файл з реалізацією системи

## Реалізовані типи

### Базові типи товарів

```typescript
type BaseProduct = {
    id: number
    name: string
    price: number
    description: string
    inStock: boolean
}

type Electronics = BaseProduct & {
    category: 'electronics'
    brand: string
    warranty: number
    powerConsumption: string
}

type Clothing = BaseProduct & {
    category: 'clothing'
    size: string
    color: string
    material: string
}

type Book = BaseProduct & {
    category: 'books'
    author: string
    isbn: string
    pages: number
    publisher: string
}
```

### Тип кошика

```typescript
type CartItem<T extends BaseProduct> = {
    product: T
    quantity: number
}
```

## Реалізовані функції з Generic типами

### 1. Функції пошуку та фільтрації

#### `findProduct<T>`
Знаходить товар за ID з використанням generic типу.

```typescript
const findProduct = <T extends BaseProduct>(
    products: T[],
    id: number
): T | undefined
```

**Приклад:**
```typescript
const phone = findProduct(electronics, 1)
// Тип: Electronics | undefined
```

#### `filterByPrice<T>`
Фільтрує товари за максимальною ціною.

```typescript
const filterByPrice = <T extends BaseProduct>(
    products: T[],
    maxPrice: number
): T[]
```

**Приклад:**
```typescript
const affordable = filterByPrice(electronics, 10000)
// Тип: Electronics[]
```

#### `filterInStock<T>`
Повертає тільки товари, що є в наявності.

```typescript
const filterInStock = <T extends BaseProduct>(products: T[]): T[]
```

#### `searchByName<T>`
Пошук товарів за назвою (часткове співпадіння).

```typescript
const searchByName = <T extends BaseProduct>(
    products: T[],
    searchTerm: string
): T[]
```

#### `sortByPrice<T>`
Сортує товари за ціною (зростання або спадання).

```typescript
const sortByPrice = <T extends BaseProduct>(
    products: T[],
    order: 'asc' | 'desc' = 'asc'
): T[]
```

### 2. Функції для роботи з кошиком

#### `addToCart<T>`
Додає товар в кошик або збільшує кількість.

```typescript
const addToCart = <T extends BaseProduct>(
    cart: CartItem<T>[],
    product: T,
    quantity: number
): CartItem<T>[]
```

**Валідація:**
- Перевіряє, що кількість > 0
- Перевіряє наявність товару на складі
- Автоматично об'єднує, якщо товар вже є в кошику

**Приклад:**
```typescript
let cart: CartItem<Electronics>[] = []
cart = addToCart(cart, phone, 1)
cart = addToCart(cart, laptop, 2)
```

#### `removeFromCart<T>`
Видаляє товар з кошика.

```typescript
const removeFromCart = <T extends BaseProduct>(
    cart: CartItem<T>[],
    productId: number
): CartItem<T>[]
```

#### `updateQuantity<T>`
Оновлює кількість товару в кошику.

```typescript
const updateQuantity = <T extends BaseProduct>(
    cart: CartItem<T>[],
    productId: number,
    quantity: number
): CartItem<T>[]
```

**Особливість:** Якщо кількість <= 0, товар видаляється з кошика.

#### `calculateTotal<T>`
Підраховує загальну вартість всіх товарів у кошику.

```typescript
const calculateTotal = <T extends BaseProduct>(
    cart: CartItem<T>[]
): number
```

**Приклад:**
```typescript
const total = calculateTotal(cart) // 36800
```

#### `getTotalItems<T>`
Підраховує загальну кількість товарів.

```typescript
const getTotalItems = <T extends BaseProduct>(
    cart: CartItem<T>[]
): number
```

#### `clearCart<T>`
Очищає кошик.

```typescript
const clearCart = <T extends BaseProduct>(): CartItem<T>[]
```

## Демонстрація роботи

### Приклад 1: Пошук та фільтрація

```typescript
// Пошук товару
const phone = findProduct(electronics, 1)
console.log(phone?.name) // "iPhone 15 Pro"

// Фільтрація за ціною
const affordable = filterByPrice(electronics, 10000)

// Пошук за назвою
const macbooks = searchByName(electronics, 'MacBook')
```

### Приклад 2: Робота з кошиком

```typescript
let cart: CartItem<Electronics>[] = []

// Додавання товарів
cart = addToCart(cart, phone, 1)
cart = addToCart(cart, laptop, 2)

// Підрахунок суми
const total = calculateTotal(cart) // 115000 UAH

// Оновлення кількості
cart = updateQuantity(cart, 1, 3)

// Видалення товару
cart = removeFromCart(cart, 2)
```

### Приклад 3: Змішаний кошик

```typescript
let mixedCart: CartItem<Product>[] = []

mixedCart = addToCart(mixedCart, phone, 1)      // Electronics
mixedCart = addToCart(mixedCart, tshirt, 2)    // Clothing
mixedCart = addToCart(mixedCart, book, 1)      // Book

const total = calculateTotal(mixedCart) // 36800 UAH
```

## Переваги використання Generics

### 1. Типобезпека
```typescript
// TypeScript знає точний тип результату
const phone: Electronics | undefined = findProduct(electronics, 1)
const book: Book | undefined = findProduct(books, 7)
```

### 2. Переповторюваність коду
Одна функція працює з різними типами товарів:
```typescript
filterByPrice(electronics, 10000)  // Electronics[]
filterByPrice(clothing, 2000)      // Clothing[]
filterByPrice(books, 1000)         // Book[]
```

### 3. Автодоповнення в IDE
IDE знає про всі поля кожного типу товару.

### 4. Валідація на етапі компіляції
```typescript
// Помилка на етапі компіляції, якщо передати неправильний тип
const cart: CartItem<Electronics>[] = []
addToCart(cart, book, 1) // ❌ Type error!
```

## Валідація даних

Всі функції включають перевірку вхідних даних:

- ✅ Перевірка на від'ємні ціни
- ✅ Перевірка на від'ємну кількість
- ✅ Перевірка наявності на складі
- ✅ Автоматична очистка при кількості <= 0

## Результат виконання

```bash
npm run build
node dist/shop-system.js
```

**Вивід:**
```
=== SHOP SYSTEM WITH GENERICS ===

--- Finding product by ID ---
Found phone: iPhone 15 Pro

--- Cart summary ---
Total items: 2
Total price: 80000 UAH

--- Mixed cart with different product types ---
Cart contents:
- iPhone 15 Pro x1 = 35000 UAH
- Classic T-Shirt x2 = 1000 UAH
- TypeScript Handbook x1 = 800 UAH
Total: 36800 UAH
```

## Посилання

📂 **Вихідний код:** [src/shop-system.ts](./src/shop-system.ts)

## Автор
Denys Harkavenko - Практична робота №5
