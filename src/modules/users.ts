import type { User } from '../types/User.js'
import { fetchUsers } from './api.js'
import { usersGrid, usersLoading } from './dom.js'
import { openModal } from './modal.js'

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

export async function displayUsers(): Promise<void> {
	if (!usersGrid || !usersLoading) return

	try {
		usersLoading.style.display = 'block'
		const users: User[] = await fetchUsers()

		usersLoading.style.display = 'none'
		usersGrid.innerHTML = users
			.map((user: User, index: number) => createUserCard(user, index))
			.join('')

		const userCards: NodeListOf<Element> = document.querySelectorAll('.user-card')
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
