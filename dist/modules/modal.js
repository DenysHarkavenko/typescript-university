import { modal, modalBody } from './dom.js';
export function openModal(content) {
    if (modal && modalBody) {
        modalBody.innerHTML = content;
        modal.classList.add('show');
    }
}
export function closeModal() {
    if (modal) {
        modal.classList.remove('show');
    }
}
//# sourceMappingURL=modal.js.map