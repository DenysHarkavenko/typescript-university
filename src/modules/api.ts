import type { User } from '../types/User.js'
import type { Post } from '../types/Post.js'

export async function fetchUsers(): Promise<User[]> {
	const response: Response = await fetch(
		'https://jsonplaceholder.typicode.com/users'
	)
	const users: User[] = await response.json()
	return users
}

export async function fetchPosts(): Promise<Post[]> {
	const response: Response = await fetch(
		'https://jsonplaceholder.typicode.com/posts'
	)
	const posts: Post[] = await response.json()
	return posts
}
