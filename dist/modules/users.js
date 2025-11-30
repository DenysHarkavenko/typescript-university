var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { fetchUsers } from './api.js';
import { usersGrid, usersLoading } from './dom.js';
import { openModal } from './modal.js';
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
export function displayUsers() {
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
//# sourceMappingURL=users.js.map