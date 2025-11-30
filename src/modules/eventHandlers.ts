import {
	openModalBtn,
	modalClose,
	modal,
	scrollToTopBtn,
	loadPostsBtn,
	searchInput,
	menuToggle,
} from './dom.js'
import { openModal, closeModal } from './modal.js'
import { displayPosts } from './posts.js'
import {
	handleScroll,
	scrollToTop,
	smoothScrollToSection,
	toggleMobileMenu,
} from './navigation.js'

export function initModalEvents(): void {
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
}

export function initScrollEvents(): void {
	window.addEventListener('scroll', handleScroll)

	if (scrollToTopBtn) {
		scrollToTopBtn.addEventListener('click', scrollToTop)
	}
}

export function initNavigationEvents(): void {
	const navLinks: NodeListOf<Element> = document.querySelectorAll('.nav-menu a')
	navLinks.forEach((link: Element) => {
		link.addEventListener('click', smoothScrollToSection)
	})

	if (menuToggle) {
		menuToggle.addEventListener('click', toggleMobileMenu)
	}
}

export function initPostsEvents(): void {
	if (loadPostsBtn) {
		loadPostsBtn.addEventListener('click', () => {
			const searchTerm: string = searchInput ? searchInput.value : ''
			displayPosts(searchTerm)
		})
	}

	if (searchInput) {
		searchInput.addEventListener('keyup', (e: KeyboardEvent) => {
			if (e.key === 'Enter' && searchInput) {
				displayPosts(searchInput.value)
			}
		})
	}
}

export function initKeyboardEvents(): void {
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
}
