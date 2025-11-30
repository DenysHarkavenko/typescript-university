import { scrollToTopBtn, navbar, navMenu } from './dom.js';
let lastScrollPosition = 0;
export function handleScroll() {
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
export function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth',
    });
}
export function smoothScrollToSection(event) {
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
export function toggleMobileMenu() {
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}
//# sourceMappingURL=navigation.js.map