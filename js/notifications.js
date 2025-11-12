// Notification Center

const Notifications = {
    notifications: [],
    unreadCount: 0,
    container: null,
    bell: null,

    init: function() {
        // Only initialize if user is authenticated
        if (!StateManager || !StateManager.session || !StateManager.session.isAuthenticated()) {
            // Hide bell if it exists
            const existingBell = document.getElementById('notification-bell');
            if (existingBell) {
                const bellLi = existingBell.closest('li');
                if (bellLi) {
                    bellLi.style.display = 'none';
                }
            }
            return;
        }

        this.createBell();
        this.createContainer();
        this.loadNotifications();
    },

    createBell: function() {
        // Check if bell already exists
        if (document.getElementById('notification-bell')) {
            // Show it if it exists but was hidden
            const existingBell = document.getElementById('notification-bell');
            const bellLi = existingBell.closest('li');
            if (bellLi) {
                bellLi.style.display = '';
            }
            return;
        }

        const bell = document.createElement('button');
        bell.id = 'notification-bell';
        bell.className = 'notification-bell';
        bell.setAttribute('aria-label', 'Notifications');
        bell.innerHTML = `
            <span class="bell-icon">🔔</span>
            <span class="notification-badge" id="notificationBadge" style="display: none;">0</span>
        `;

        bell.addEventListener('click', () => this.toggleContainer());

        // Add to navigation
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            const li = document.createElement('li');
            li.setAttribute('data-auth', 'private'); // Mark as private
            li.appendChild(bell);
            // Insert before the login/logout button (last element)
            navMenu.insertBefore(li, navMenu.lastElementChild);
        }

        this.bell = bell;
    },

    createContainer: function() {
        const container = document.createElement('div');
        container.id = 'notificationContainer';
        container.className = 'notification-container';
        container.innerHTML = `
            <div class="notification-header">
                <h3>Notifications</h3>
                <button class="notification-mark-all" id="markAllRead">Mark all as read</button>
            </div>
            <div class="notification-list" id="notificationList">
                <div class="notification-empty">No notifications</div>
            </div>
        `;
        document.body.appendChild(container);
        this.container = container;

        // Mark all as read
        document.getElementById('markAllRead').addEventListener('click', () => {
            this.markAllAsRead();
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target) && !this.bell.contains(e.target)) {
                container.classList.remove('show');
            }
        });
    },

    toggleContainer: function() {
        this.container.classList.toggle('show');
    },

    add: function(notification) {
        notification.id = generateId();
        notification.read = false;
        notification.createdAt = new Date().toISOString();
        this.notifications.unshift(notification);
        this.unreadCount++;
        this.render();
        this.updateBadge();
        this.save();
    },

    markAsRead: function(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification && !notification.read) {
            notification.read = true;
            this.unreadCount--;
            this.render();
            this.updateBadge();
            this.save();
        }
    },

    markAllAsRead: function() {
        this.notifications.forEach(n => n.read = true);
        this.unreadCount = 0;
        this.render();
        this.updateBadge();
        this.save();
    },

    remove: function(id) {
        const notification = this.notifications.find(n => n.id === id);
        if (notification && !notification.read) {
            this.unreadCount--;
        }
        this.notifications = this.notifications.filter(n => n.id !== id);
        this.render();
        this.updateBadge();
        this.save();
    },

    render: function() {
        const list = document.getElementById('notificationList');
        if (this.notifications.length === 0) {
            list.innerHTML = '<div class="notification-empty">No notifications</div>';
            return;
        }

        list.innerHTML = this.notifications.map(notif => `
            <div class="notification-item ${notif.read ? '' : 'unread'}" data-id="${notif.id}">
                <div class="notification-icon">${this.getIcon(notif.type)}</div>
                <div class="notification-content">
                    <p class="notification-text">${sanitizeHTML(notif.message)}</p>
                    <small class="notification-time">${formatDate(notif.createdAt)}</small>
                </div>
                <button class="notification-close" data-id="${notif.id}" aria-label="Remove notification">&times;</button>
            </div>
        `).join('');

        // Add event listeners
        list.querySelectorAll('.notification-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.target.classList.contains('notification-close')) {
                    const id = item.dataset.id;
                    const notification = this.notifications.find(n => n.id === id);
                    this.markAsRead(id);
                    if (notification && notification.action) {
                        notification.action();
                    }
                }
            });
        });

        list.querySelectorAll('.notification-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.remove(btn.dataset.id);
            });
        });
    },

    updateBadge: function() {
        const badge = document.getElementById('notificationBadge');
        if (this.unreadCount > 0) {
            badge.textContent = this.unreadCount > 99 ? '99+' : this.unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    },

    getIcon: function(type) {
        const icons = {
            match: '💕',
            message: '💬',
            like: '❤️',
            super_like: '⭐',
            view: '👁️',
            system: 'ℹ️'
        };
        return icons[type] || icons.system;
    },

    loadNotifications: function() {
        const saved = localStorage.getItem('ocean_love_notifications');
        if (saved) {
            try {
                this.notifications = JSON.parse(saved);
                this.unreadCount = this.notifications.filter(n => !n.read).length;
                this.render();
                this.updateBadge();
            } catch (e) {
                console.error('Failed to load notifications', e);
            }
        }
    },

    save: function() {
        localStorage.setItem('ocean_love_notifications', JSON.stringify(this.notifications));
    }
};

// Initialize on load - only if authenticated
document.addEventListener('DOMContentLoaded', () => {
    // Wait a bit for auth-guard to initialize
    setTimeout(() => {
        if (StateManager && StateManager.session && StateManager.session.isAuthenticated()) {
            Notifications.init();
        }
    }, 100);
});

// Simulate notifications for demo
setTimeout(() => {
    if (StateManager && StateManager.session && StateManager.session.isAuthenticated()) {
        Notifications.add({
            type: 'match',
            message: 'You have a new match!',
            action: () => window.location.href = 'messages.html'
        });
    }
}, 5000);

