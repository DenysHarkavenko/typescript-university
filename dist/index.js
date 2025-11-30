var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function fetchUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch('https://jsonplaceholder.typicode.com/users');
        const users = yield response.json();
        return users;
    });
}
function fetchPosts() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = yield response.json();
        return posts;
    });
}
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const openModalBtn = document.getElementById('openModalBtn');
const scrollToTopBtn = document.getElementById('scrollToTop');
const usersGrid = document.getElementById('usersGrid');
const usersLoading = document.getElementById('usersLoading');
const postsGrid = document.getElementById('postsGrid');
const postsLoading = document.getElementById('postsLoading');
const loadPostsBtn = document.getElementById('loadPostsBtn');
const searchInput = document.getElementById('searchInput');
const navbar = document.querySelector('.header');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
function openModal(content) {
    if (modal && modalBody) {
        modalBody.innerHTML = content;
        modal.classList.add('show');
    }
}
function closeModal() {
    if (modal) {
        modal.classList.remove('show');
    }
}
function createUserCard(user, index) {
    const delay = index * 0.1;
    return `
        <div class="user-card" style="animation-delay: ${delay}s" data-user-id="${user.id}">
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        </div>
    `;
}
function displayUsers() {
    return __awaiter(this, void 0, void 0, function* () {
        if (!usersGrid || !usersLoading)
            return;
        try {
            usersLoading.style.display = 'block';
            const users = yield fetchUsers();
            usersLoading.style.display = 'none';
            usersGrid.innerHTML = users
                .map((user, index) => createUserCard(user, index))
                .join('');
            const userCards = document.querySelectorAll('.user-card');
            userCards.forEach((card) => {
                card.addEventListener('click', () => {
                    const userId = card.getAttribute('data-user-id');
                    if (userId) {
                        const user = users.find((u) => u.id === parseInt(userId));
                        if (user) {
                            showUserDetails(user);
                        }
                    }
                });
            });
        }
        catch (error) {
            usersLoading.innerHTML = 'Error loading users. Please try again later.';
            console.error('Error fetching users:', error);
        }
    });
}
function showUserDetails(user) {
    const content = `
        <h3>${user.name}</h3>
        <p><strong>ID:</strong> ${user.id}</p>
        <p><strong>Email:</strong> <a href="mailto:${user.email}">${user.email}</a></p>
        <p><strong>Phone:</strong> <a href="tel:${user.phone}">${user.phone}</a></p>
        <p><strong>Website:</strong> <a href="https://${user.website}" target="_blank">${user.website}</a></p>
        <p><strong>Company:</strong> ${user.company.name}</p>
    `;
    openModal(content);
}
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
function displayPosts() {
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
function handleScroll() {
    const scrollPosition = window.pageYOffset;
    if (scrollToTopBtn) {
        if (scrollPosition > 300) {
            scrollToTopBtn.classList.add('show');
        }
        else {
            scrollToTopBtn.classList.remove('show');
        }
    }
    if (navbar) {
        const currentScroll = scrollPosition;
        if (currentScroll > lastScrollPosition && currentScroll > 100) {
            navbar.classList.add('hide');
        }
        else {
            navbar.classList.remove('hide');
        }
        lastScrollPosition = currentScroll;
    }
}
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth',
    });
}
function smoothScrollToSection(event) {
    var _a;
    event.preventDefault();
    const target = event.target;
    if (target.tagName === 'A' && ((_a = target.getAttribute('href')) === null || _a === void 0 ? void 0 : _a.startsWith('#'))) {
        const sectionId = target.getAttribute('href');
        if (sectionId) {
            const section = document.querySelector(sectionId);
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        }
    }
}
function toggleMobileMenu() {
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}
if (openModalBtn) {
    openModalBtn.addEventListener('click', () => {
        const demoContent = `
            <p>This is a demo modal!</p>
            <p>Click on any user card to see their detailed information.</p>
            <p>This modal demonstrates:</p>
            <ul>
                <li>Click event handling</li>
                <li>CSS animations</li>
                <li>Dynamic content display</li>
            </ul>
        `;
        openModal(demoContent);
    });
}
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}
let lastScrollPosition = 0;
window.addEventListener('scroll', handleScroll);
if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', scrollToTop);
}
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach((link) => {
    link.addEventListener('click', smoothScrollToSection);
});
if (menuToggle) {
    menuToggle.addEventListener('click', toggleMobileMenu);
}
if (loadPostsBtn) {
    loadPostsBtn.addEventListener('click', () => {
        const searchTerm = searchInput ? searchInput.value : '';
        displayPosts(searchTerm);
    });
}
if (searchInput) {
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            displayPosts(searchInput.value);
        }
    });
}
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (modal === null || modal === void 0 ? void 0 : modal.classList.contains('show'))) {
        closeModal();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (searchInput) {
            searchInput.focus();
        }
    }
});
function init() {
    console.log('TS University App initialized!');
    displayUsers();
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
        observer.observe(section);
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
}
else {
    init();
}
export { fetchUsers, fetchPosts, openModal, closeModal, displayUsers, displayPosts, };
//# sourceMappingURL=index.js.map