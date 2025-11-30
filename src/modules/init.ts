import { displayUsers } from './users.js'

export function initAnimations(): void {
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

export function initApp(): void {
	console.log('TS University App initialized!')
	displayUsers()
	initAnimations()
}
