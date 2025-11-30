var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { fetchPosts } from './api.js';
import { postsGrid, postsLoading } from './dom.js';
function createPostCard(post, index) {
    const delay = index * 0.05;
    return `
        <div class="post-card" style="animation-delay: ${delay}s">
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <small>User ID: ${post.userId} | Post ID: ${post.id}</small>
        </div>
    `;
}
export function displayPosts() {
    return __awaiter(this, arguments, void 0, function* (searchTerm = '') {
        if (!postsGrid || !postsLoading)
            return;
        try {
            postsLoading.style.display = 'block';
            const posts = yield fetchPosts();
            const filteredPosts = searchTerm
                ? posts.filter((post) => post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    post.body.toLowerCase().includes(searchTerm.toLowerCase()))
                : posts.slice(0, 12);
            postsLoading.style.display = 'none';
            if (filteredPosts.length === 0) {
                postsGrid.innerHTML =
                    '<p class="loading">No posts found matching your search.</p>';
            }
            else {
                postsGrid.innerHTML = filteredPosts
                    .map((post, index) => createPostCard(post, index))
                    .join('');
            }
        }
        catch (error) {
            postsLoading.style.display = 'none';
            postsGrid.innerHTML =
                '<p class="loading">Error loading posts. Please try again later.</p>';
            console.error('Error fetching posts:', error);
        }
    });
}
//# sourceMappingURL=posts.js.map