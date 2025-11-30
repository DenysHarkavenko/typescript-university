import { scrollToTopBtn, navbar, navMenu } from './dom.js'

let lastScrollPosition: number = 0

export function handleScroll(): void {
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

export function scrollToTop(): void {
	window.scrollTo({
		top: 0,
		behavior: 'smooth',
	})
}

export function smoothScrollToSection(event: Event): void {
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

export function toggleMobileMenu(): void {
	if (navMenu) {
		navMenu.classList.toggle('active')
	}
}
