interface User {
	id: number
	name: string
	email: string
	phone: string
	website: string
	company: {
		name: string
	}
}

interface Post {
	userId: number
	id: number
	title: string
	body: string
}

async function fetchUsers(): Promise<User[]> {
	const response: Response = await fetch(
		'https://jsonplaceholder.typicode.com/users'
	)
	const users: User[] = await response.json()
	return users
}

async function fetchPosts(): Promise<Post[]> {
	const response: Response = await fetch(
		'https://jsonplaceholder.typicode.com/posts'
	)
	const posts: Post[] = await response.json()
	return posts
}

const modal: HTMLElement | null = document.getElementById('modal')
const modalBody: HTMLElement | null = document.getElementById('modalBody')
const modalClose: HTMLElement | null = document.getElementById('modalClose')
const openModalBtn: HTMLElement | null = document.getElementById('openModalBtn')
const scrollToTopBtn: HTMLElement | null =
	document.getElementById('scrollToTop')
const usersGrid: HTMLElement | null = document.getElementById('usersGrid')
const usersLoading: HTMLElement | null = document.getElementById('usersLoading')
const postsGrid: HTMLElement | null = document.getElementById('postsGrid')
const postsLoading: HTMLElement | null = document.getElementById('postsLoading')
const loadPostsBtn: HTMLElement | null = document.getElementById('loadPostsBtn')
const searchInput: HTMLInputElement | null = document.getElementById(
	'searchInput'
) as HTMLInputElement
const navbar: HTMLElement | null = document.querySelector('.header')
const menuToggle: HTMLElement | null = document.querySelector('.menu-toggle')
const navMenu: HTMLElement | null = document.querySelector('.nav-menu')

function openModal(content: string): void {
	if (modal && modalBody) {
		modalBody.innerHTML = content
		modal.classList.add('show')
	}
}

function closeModal(): void {
	if (modal) {
		modal.classList.remove('show')
	}
}

function createUserCard(user: User, index: number): string {
	const delay: number = index * 0.1
	return `
        <div class="user-card" style="animation-delay: ${delay}s" data-user-id="${user.id}">
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        </div>
    `
}

async function displayUsers(): Promise<void> {
	if (!usersGrid || !usersLoading) return

	try {
		usersLoading.style.display = 'block'
		const users: User[] = await fetchUsers()

		usersLoading.style.display = 'none'
		usersGrid.innerHTML = users
			.map((user: User, index: number) => createUserCard(user, index))
			.join('')

		const userCards: NodeListOf<Element> =
			document.querySelectorAll('.user-card')
		userCards.forEach((card: Element) => {
			card.addEventListener('click', () => {
				const userId: string | null = card.getAttribute('data-user-id')
				if (userId) {
					const user: User | undefined = users.find(
						(u: User) => u.id === parseInt(userId)
					)
					if (user) {
						showUserDetails(user)
					}
				}
			})
		})
	} catch (error: unknown) {
		usersLoading.innerHTML = 'Error loading users. Please try again later.'
		console.error('Error fetching users:', error)
	}
}

function showUserDetails(user: User): void {
	const content: string = `
        <h3>${user.name}</h3>
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Email:</strong> <a href="mailto:${user.email}">${user.email}</a></p>
        <p><strong>Phone:</strong> <a href="tel:${user.phone}">${user.phone}</a></p>
        <p><strong>Website:</strong> <a href="https://${user.website}" target="_blank">${user.website}</a></p>
        <p><strong>Company:</strong> ${user.company.name}</p>
    `
	openModal(content)
}

function createPostCard(post: Post, index: number): string {
	const delay: number = index * 0.05
	return `
        <div class="post-card" style="animation-delay: ${delay}s">
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <small>User ID: ${post.userId} | Post ID: ${post.id}</small>
        </div>
    `
}

async function displayPosts(searchTerm: string = ''): Promise<void> {
	if (!postsGrid || !postsLoading) return

	try {
		postsLoading.style.display = 'block'
		const posts: Post[] = await fetchPosts()

		const filteredPosts: Post[] = searchTerm
			? posts.filter(
					(post: Post) =>
						post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
						post.body.toLowerCase().includes(searchTerm.toLowerCase())
			  )
			: posts.slice(0, 12)

		postsLoading.style.display = 'none'

		if (filteredPosts.length === 0) {
			postsGrid.innerHTML =
				'<p class="loading">No posts found matching your search.</p>'
		} else {
			postsGrid.innerHTML = filteredPosts
				.map((post: Post, index: number) => createPostCard(post, index))
				.join('')
		}
	} catch (error: unknown) {
		postsLoading.style.display = 'none'
		postsGrid.innerHTML =
			'<p class="loading">Error loading posts. Please try again later.</p>'
		console.error('Error fetching posts:', error)
	}
}

function handleScroll(): void {
	const scrollPosition: number = window.pageYOffset

	if (scrollToTopBtn) {
		if (scrollPosition > 300) {
			scrollToTopBtn.classList.add('show')
		} else {
			scrollToTopBtn.classList.remove('show')
		}
	}

	if (navbar) {
		const currentScroll: number = scrollPosition
		if (currentScroll > lastScrollPosition && currentScroll > 100) {
			navbar.classList.add('hide')
		} else {
			navbar.classList.remove('hide')
		}
		lastScrollPosition = currentScroll
	}
}

function scrollToTop(): void {
	window.scrollTo({
		top: 0,
		behavior: 'smooth',
	})
}

function smoothScrollToSection(event: Event): void {
	event.preventDefault()
	const target: HTMLElement = event.target as HTMLElement

	if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
		const sectionId: string | null = target.getAttribute('href')
		if (sectionId) {
			const section: HTMLElement | null = document.querySelector(sectionId)
			if (section) {
				section.scrollIntoView({ behavior: 'smooth' })

				if (navMenu) {
					navMenu.classList.remove('active')
				}
			}
		}
	}
}

function toggleMobileMenu(): void {
	if (navMenu) {
		navMenu.classList.toggle('active')
	}
}

if (openModalBtn) {
	openModalBtn.addEventListener('click', () => {
		const demoContent: string = `
            <p>This is a demo modal!</p>
            <p>Click on any user card to see their detailed information.</p>
            <p>This modal demonstrates:</p>
            <ul>
                <li>Click event handling</li>
                <li>CSS animations</li>
                <li>Dynamic content display</li>
            </ul>
        `
		openModal(demoContent)
	})
}

if (modalClose) {
	modalClose.addEventListener('click', closeModal)
}

if (modal) {
	modal.addEventListener('click', (e: MouseEvent) => {
		if (e.target === modal) {
			closeModal()
		}
	})
}

let lastScrollPosition: number = 0
window.addEventListener('scroll', handleScroll)

if (scrollToTopBtn) {
	scrollToTopBtn.addEventListener('click', scrollToTop)
}

const navLinks: NodeListOf<Element> = document.querySelectorAll('.nav-menu a')
navLinks.forEach((link: Element) => {
	link.addEventListener('click', smoothScrollToSection)
})

if (menuToggle) {
	menuToggle.addEventListener('click', toggleMobileMenu)
}

if (loadPostsBtn) {
	loadPostsBtn.addEventListener('click', () => {
		const searchTerm: string = searchInput ? searchInput.value : ''
		displayPosts(searchTerm)
	})
}

if (searchInput) {
	searchInput.addEventListener('keyup', (e: KeyboardEvent) => {
		if (e.key === 'Enter') {
			displayPosts(searchInput.value)
		}
	})
}

document.addEventListener('keydown', (e: KeyboardEvent) => {
	if (e.key === 'Escape' && modal?.classList.contains('show')) {
		closeModal()
	}

	if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
		e.preventDefault()
		if (searchInput) {
			searchInput.focus()
		}
	}
})

function init(): void {
	console.log('TS University App initialized!')
	displayUsers()

	const observerOptions: IntersectionObserverInit = {
		threshold: 0.1,
		rootMargin: '0px 0px -50px 0px',
	}

	const observer: IntersectionObserver = new IntersectionObserver(
		(entries: IntersectionObserverEntry[]) => {
			entries.forEach((entry: IntersectionObserverEntry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('animate-fade-in')
				}
			})
		},
		observerOptions
	)

	const sections: NodeListOf<Element> = document.querySelectorAll('section')
	sections.forEach((section: Element) => {
		observer.observe(section)
	})
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', init)
} else {
	init()
}

export {
	fetchUsers,
	fetchPosts,
	openModal,
	closeModal,
	displayUsers,
	displayPosts,
}
