import { modal, modalBody } from './dom.js'

export function openModal(content: string): void {
	if (modal && modalBody) {
		modalBody.innerHTML = content
		modal.classList.add('show')
	}
}

export function closeModal(): void {
	if (modal) {
		modal.classList.remove('show')
	}
}
