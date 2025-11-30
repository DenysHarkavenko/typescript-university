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

// Union тип для всіх можливих товарів
type Product = Electronics | Clothing | Book

type CartItem<T extends BaseProduct> = {
	product: T
	quantity: number
}

/**
 * Знаходить товар за ID
 * @param products - масив товарів
 * @param id - ID товару для пошуку
 * @returns знайдений товар або undefined
 */
const findProduct = <T extends BaseProduct>(
	products: T[],
	id: number
): T | undefined => {
	return products.find((product: T) => product.id === id)
}

/**
 * Фільтрує товари за максимальною ціною
 * @param products - масив товарів
 * @param maxPrice - максимальна ціна
 * @returns масив товарів, що не перевищують максимальну ціну
 */
const filterByPrice = <T extends BaseProduct>(
	products: T[],
	maxPrice: number
): T[] => {
	if (maxPrice < 0) {
		console.warn('Price cannot be negative')
		return []
	}
	return products.filter((product: T) => product.price <= maxPrice)
}

/**
 * Фільтрує товари за наявністю на складі
 * @param products - масив товарів
 * @returns масив товарів, що є в наявності
 */
const filterInStock = <T extends BaseProduct>(products: T[]): T[] => {
	return products.filter((product: T) => product.inStock)
}

/**
 * Знаходить товар за назвою (часткове співпадіння, без урахування регістру)
 * @param products - масив товарів
 * @param searchTerm - термін для пошуку
 * @returns масив знайдених товарів
 */
const searchByName = <T extends BaseProduct>(
	products: T[],
	searchTerm: string
): T[] => {
	const lowerSearch: string = searchTerm.toLowerCase()
	return products.filter((product: T) =>
		product.name.toLowerCase().includes(lowerSearch)
	)
}

/**
 * Сортує товари за ціною
 * @param products - масив товарів
 * @param order - порядок сортування ('asc' або 'desc')
 * @returns відсортований масив товарів
 */
const sortByPrice = <T extends BaseProduct>(
	products: T[],
	order: 'asc' | 'desc' = 'asc'
): T[] => {
	return [...products].sort((a: T, b: T) => {
		return order === 'asc' ? a.price - b.price : b.price - a.price
	})
}

/**
 * Додає товар в кошик або збільшує кількість, якщо товар вже є
 * @param cart - поточний кошик
 * @param product - товар для додавання
 * @param quantity - кількість товару
 * @returns оновлений кошик
 */
const addToCart = <T extends BaseProduct>(
	cart: CartItem<T>[],
	product: T,
	quantity: number
): CartItem<T>[] => {
	if (quantity <= 0) {
		console.warn('Quantity must be positive')
		return cart
	}

	if (!product.inStock) {
		console.warn(`Product "${product.name}" is out of stock`)
		return cart
	}

	const existingItem: CartItem<T> | undefined = cart.find(
		(item: CartItem<T>) => item.product.id === product.id
	)

	if (existingItem) {
		return cart.map((item: CartItem<T>) =>
			item.product.id === product.id
				? { ...item, quantity: item.quantity + quantity }
				: item
		)
	}

	return [...cart, { product, quantity }]
}

/**
 * Видаляє товар з кошика
 * @param cart - поточний кошик
 * @param productId - ID товару для видалення
 * @returns оновлений кошик
 */
const removeFromCart = <T extends BaseProduct>(
	cart: CartItem<T>[],
	productId: number
): CartItem<T>[] => {
	return cart.filter((item: CartItem<T>) => item.product.id !== productId)
}

/**
 * Оновлює кількість товару в кошику
 * @param cart - поточний кошик
 * @param productId - ID товару
 * @param quantity - нова кількість
 * @returns оновлений кошик
 */
const updateQuantity = <T extends BaseProduct>(
	cart: CartItem<T>[],
	productId: number,
	quantity: number
): CartItem<T>[] => {
	if (quantity <= 0) {
		return removeFromCart(cart, productId)
	}

	return cart.map((item: CartItem<T>) =>
		item.product.id === productId ? { ...item, quantity } : item
	)
}

/**
 * Підраховує загальну вартість товарів в кошику
 * @param cart - кошик з товарами
 * @returns загальна сума
 */
const calculateTotal = <T extends BaseProduct>(
	cart: CartItem<T>[]
): number => {
	return cart.reduce((total: number, item: CartItem<T>) => {
		return total + item.product.price * item.quantity
	}, 0)
}

/**
 * Підраховує загальну кількість товарів в кошику
 * @param cart - кошик з товарами
 * @returns загальна кількість товарів
 */
const getTotalItems = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
	return cart.reduce(
		(total: number, item: CartItem<T>) => total + item.quantity,
		0
	)
}

/**
 * Очищає кошик
 * @returns порожній кошик
 */
const clearCart = <T extends BaseProduct>(): CartItem<T>[] => {
	return []
}

const electronics: Electronics[] = [
	{
		id: 1,
		name: 'iPhone 15 Pro',
		price: 35000,
		description: 'Latest Apple smartphone with A17 chip',
		inStock: true,
		category: 'electronics',
		brand: 'Apple',
		warranty: 12,
		powerConsumption: '20W',
	},
	{
		id: 2,
		name: 'MacBook Air M2',
		price: 45000,
		description: 'Lightweight laptop with M2 chip',
		inStock: true,
		category: 'electronics',
		brand: 'Apple',
		warranty: 12,
		powerConsumption: '65W',
	},
	{
		id: 3,
		name: 'Sony WH-1000XM5',
		price: 12000,
		description: 'Premium noise-cancelling headphones',
		inStock: false,
		category: 'electronics',
		brand: 'Sony',
		warranty: 24,
		powerConsumption: '5W',
	},
]

const clothing: Clothing[] = [
	{
		id: 4,
		name: 'Classic T-Shirt',
		price: 500,
		description: 'Comfortable cotton t-shirt',
		inStock: true,
		category: 'clothing',
		size: 'M',
		color: 'Black',
		material: 'Cotton',
	},
	{
		id: 5,
		name: 'Denim Jeans',
		price: 1500,
		description: 'Classic blue jeans',
		inStock: true,
		category: 'clothing',
		size: 'L',
		color: 'Blue',
		material: 'Denim',
	},
	{
		id: 6,
		name: 'Winter Jacket',
		price: 3500,
		description: 'Warm winter jacket',
		inStock: true,
		category: 'clothing',
		size: 'XL',
		color: 'Navy',
		material: 'Polyester',
	},
]

const books: Book[] = [
	{
		id: 7,
		name: 'TypeScript Handbook',
		price: 800,
		description: 'Complete guide to TypeScript',
		inStock: true,
		category: 'books',
		author: 'Microsoft',
		isbn: '978-1-234567-89-0',
		pages: 450,
		publisher: 'Tech Books',
	},
	{
		id: 8,
		name: 'Clean Code',
		price: 1200,
		description: 'A Handbook of Agile Software Craftsmanship',
		inStock: true,
		category: 'books',
		author: 'Robert C. Martin',
		isbn: '978-0-132350-88-4',
		pages: 464,
		publisher: 'Prentice Hall',
	},
]

function demonstrateShopSystem(): void {
	console.log('=== SHOP SYSTEM WITH GENERICS ===\n')

	// Пошук товару за ID
	console.log('--- Finding product by ID ---')
	const phone: Electronics | undefined = findProduct(electronics, 1)
	console.log('Found phone:', phone?.name)
	console.log()

	// Фільтрація за ціною
	console.log('--- Filtering products by price (max 10000) ---')
	const affordableElectronics: Electronics[] = filterByPrice(electronics, 10000)
	console.log(
		'Affordable electronics:',
		affordableElectronics.map((p) => p.name)
	)
	console.log()

	// Пошук за назвою
	console.log('--- Searching by name (MacBook) ---')
	const macbooks: Electronics[] = searchByName(electronics, 'MacBook')
	console.log('Found:', macbooks.map((p) => p.name))
	console.log()

	// Фільтрація товарів в наявності
	console.log('--- Filtering in-stock products ---')
	const inStockElectronics: Electronics[] = filterInStock(electronics)
	console.log(
		'In stock:',
		inStockElectronics.map((p) => p.name)
	)
	console.log()

	// Сортування за ціною
	console.log('--- Sorting clothing by price (asc) ---')
	const sortedClothing: Clothing[] = sortByPrice(clothing, 'asc')
	sortedClothing.forEach((item) => {
		console.log(`${item.name}: ${item.price} UAH`)
	})
	console.log()

	// Робота з кошиком
	console.log('--- Working with cart ---')
	let cart: CartItem<Electronics>[] = []

	// Додавання товарів
	if (phone) {
		cart = addToCart(cart, phone, 1)
		console.log(`Added ${phone.name} to cart`)
	}

	const laptop: Electronics | undefined = findProduct(electronics, 2)
	if (laptop) {
		cart = addToCart(cart, laptop, 1)
		console.log(`Added ${laptop.name} to cart`)
	}

	// Спроба додати товар, якого немає в наявності
	const headphones: Electronics | undefined = findProduct(electronics, 3)
	if (headphones) {
		cart = addToCart(cart, headphones, 1)
	}

	console.log()

	// Підрахунок суми
	console.log('--- Cart summary ---')
	console.log('Total items:', getTotalItems(cart))
	console.log('Total price:', calculateTotal(cart), 'UAH')
	console.log()

	// Оновлення кількості
	console.log('--- Updating quantity ---')
	cart = updateQuantity(cart, 1, 2)
	console.log('Updated phone quantity to 2')
	console.log('New total:', calculateTotal(cart), 'UAH')
	console.log()

	// Видалення з кошика
	console.log('--- Removing from cart ---')
	cart = removeFromCart(cart, 2)
	console.log('Removed laptop from cart')
	console.log('New total:', calculateTotal(cart), 'UAH')
	console.log()

	// Робота з різними типами товарів
	console.log('--- Mixed cart with different product types ---')
	let mixedCart: CartItem<Product>[] = []

	const tshirt: Clothing | undefined = findProduct(clothing, 4)
	const book: Book | undefined = findProduct(books, 7)

	if (phone) mixedCart = addToCart(mixedCart, phone, 1)
	if (tshirt) mixedCart = addToCart(mixedCart, tshirt, 2)
	if (book) mixedCart = addToCart(mixedCart, book, 1)

	console.log('Cart contents:')
	mixedCart.forEach((item) => {
		console.log(
			`- ${item.product.name} x${item.quantity} = ${item.product.price * item.quantity} UAH`
		)
	})
	console.log('Total:', calculateTotal(mixedCart), 'UAH')
}

demonstrateShopSystem()

export {
	type BaseProduct,
	type Electronics,
	type Clothing,
	type Book,
	type Product,
	type CartItem,
	findProduct,
	filterByPrice,
	filterInStock,
	searchByName,
	sortByPrice,
	addToCart,
	removeFromCart,
	updateQuantity,
	calculateTotal,
	getTotalItems,
	clearCart,
}
