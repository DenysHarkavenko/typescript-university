import { openModalBtn, modalClose, modal, scrollToTopBtn, loadPostsBtn, searchInput, menuToggle, } from './dom.js';
import { openModal, closeModal } from './modal.js';
import { displayPosts } from './posts.js';
import { handleScroll, scrollToTop, smoothScrollToSection, toggleMobileMenu, } from './navigation.js';
export function initModalEvents() {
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
}
export function initScrollEvents() {
    window.addEventListener('scroll', handleScroll);
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', scrollToTop);
    }
}
export function initNavigationEvents() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach((link) => {
        link.addEventListener('click', smoothScrollToSection);
    });
    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMobileMenu);
    }
}
export function initPostsEvents() {
    if (loadPostsBtn) {
        loadPostsBtn.addEventListener('click', () => {
            const searchTerm = searchInput ? searchInput.value : '';
            displayPosts(searchTerm);
        });
    }
    if (searchInput) {
        searchInput.addEventListener('keyup', (e) => {
            if (e.key === 'Enter' && searchInput) {
                displayPosts(searchInput.value);
            }
        });
    }
}
export function initKeyboardEvents() {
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
}
//# sourceMappingURL=eventHandlers.js.map