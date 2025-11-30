import { initApp } from './modules/init.js';
import { initModalEvents, initScrollEvents, initNavigationEvents, initPostsEvents, initKeyboardEvents, } from './modules/eventHandlers.js';
function main() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initializeApp();
        });
    }
    else {
        initializeApp();
    }
}
function initializeApp() {
    initApp();
    initModalEvents();
    initScrollEvents();
    initNavigationEvents();
    initPostsEvents();
    initKeyboardEvents();
}
main();
//# sourceMappingURL=main.js.map