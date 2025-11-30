import type { Post } from '../types/Post.js'
import { fetchPosts } from './api.js'
import { postsGrid, postsLoading } from './dom.js'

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

export async function displayPosts(searchTerm: string = ''): Promise<void> {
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
