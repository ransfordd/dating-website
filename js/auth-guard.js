// Authentication Guard - Protects private routes

const AuthGuard = {
    // Define public pages (no authentication required)
    publicPages: [
        'index.html',
        'login.html',
        'signup.html',
        'forgot-password.html',
        'reset-password.html',
        'help.html',
        'terms.html',
        'privacy.html',
        'about.html',
        'contact.html',
        'safety.html',
        'community-guidelines.html',
        'pricing.html',
        'blog.html',
        'success-stories.html',
        'verify-email.html'
    ],

    // Define pages that require authentication but allow limited access
    limitedAccessPages: {
        'browse.html': {
            allowPublic: true,
            limitedView: true
        }
    },

    // Check if current page is public
    isPublicPage: function() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        return this.publicPages.includes(currentPage);
    },

    // Check if current page has limited access
    hasLimitedAccess: function() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        return this.limitedAccessPages[currentPage] !== undefined;
    },

    // Protect route - call this on page load
    protect: function() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const isAuthenticated = StateManager.session.isAuthenticated();

        // If it's a public page, allow access
        if (this.isPublicPage()) {
            // If user is logged in and tries to access login/signup, redirect to dashboard
            if ((currentPage === 'login.html' || currentPage === 'signup.html') && isAuthenticated) {
                const redirectTo = StateManager.temp.get('redirectAfterLogin') || 'dashboard.html';
                StateManager.temp.clear('redirectAfterLogin');
                window.location.href = redirectTo;
            }
            return true;
        }

        // Check for limited access pages
        if (this.hasLimitedAccess()) {
            const pageConfig = this.limitedAccessPages[currentPage];
            if (pageConfig.allowPublic) {
                // Allow access but show limited view if not authenticated
                if (!isAuthenticated && pageConfig.limitedView) {
                    this.enableLimitedView();
                }
                return true;
            }
        }

        // Private page - require authentication
        if (!isAuthenticated) {
            // Store intended destination
            StateManager.temp.set('redirectAfterLogin', currentPage);
            // Redirect to login
            Toast.warning('Please login to access this page');
            window.location.href = 'login.html';
            return false;
        }

        return true;
    },

    // Enable limited view for public access
    enableLimitedView: function() {
        // Add limited view class to body
        document.body.classList.add('limited-view');
        
        // Show login prompt overlay
        const overlay = document.createElement('div');
        overlay.id = 'limitedViewOverlay';
        overlay.className = 'limited-view-overlay';
        overlay.innerHTML = `
            <div class="limited-view-prompt">
                <h2>🔒 Limited View</h2>
                <p>Sign up or login to see full profiles and connect with matches!</p>
                <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                    <a href="signup.html" class="btn btn-primary">Sign Up Free</a>
                    <a href="login.html" class="btn btn-secondary">Login</a>
                </div>
                <button class="limited-view-close" onclick="document.getElementById('limitedViewOverlay').remove(); document.body.classList.remove('limited-view');">Continue Browsing</button>
            </div>
        `;
        document.body.appendChild(overlay);

        // Limit number of profiles shown
        const profilesGrid = document.getElementById('profilesGrid');
        if (profilesGrid) {
            const cards = profilesGrid.querySelectorAll('.profile-card');
            cards.forEach((card, index) => {
                if (index >= 6) { // Show only first 6 profiles
                    card.style.opacity = '0.5';
                    card.style.pointerEvents = 'none';
                    card.innerHTML += '<div class="limited-badge">Sign up to see more</div>';
                }
            });
        }

        // Disable some features
        const likeButtons = document.querySelectorAll('.super-like-btn, [onclick*="like"]');
        likeButtons.forEach(btn => {
            btn.disabled = true;
            btn.style.opacity = '0.5';
            btn.style.cursor = 'not-allowed';
        });
    },

    // Update navigation based on auth status
    updateNavigation: function() {
        const isAuthenticated = StateManager.session.isAuthenticated();
        const navMenu = document.getElementById('navMenu');
        if (!navMenu) return;

        // Find login/logout button
        const authButton = navMenu.querySelector('.btn-login, .btn-logout');
        
        if (isAuthenticated) {
            // User is logged in
            if (authButton) {
                authButton.textContent = 'Logout';
                authButton.className = 'btn-logout';
                authButton.href = '#';
                authButton.onclick = (e) => {
                    e.preventDefault();
                    this.logout();
                };
            }

            // Show private navigation items
            const privateItems = navMenu.querySelectorAll('[data-auth="private"]');
            privateItems.forEach(item => {
                item.style.display = '';
            });

            // Hide public-only items
            const publicItems = navMenu.querySelectorAll('[data-auth="public"]');
            publicItems.forEach(item => {
                item.style.display = 'none';
            });

            // Initialize notifications if not already initialized
            if (typeof Notifications !== 'undefined' && !document.getElementById('notification-bell')) {
                Notifications.init();
            }
        } else {
            // User is not logged in
            if (authButton) {
                authButton.textContent = 'Login';
                authButton.className = 'btn-login';
                authButton.href = 'login.html';
                authButton.onclick = null;
            }

            // Hide private navigation items (including notification bell)
            const privateItems = navMenu.querySelectorAll('[data-auth="private"]');
            privateItems.forEach(item => {
                item.style.display = 'none';
            });

            // Hide notification bell if it exists
            const notificationBell = document.getElementById('notification-bell');
            if (notificationBell) {
                const bellLi = notificationBell.closest('li');
                if (bellLi) {
                    bellLi.style.display = 'none';
                }
            }

            // Hide notification container if open
            const notificationContainer = document.querySelector('.notification-container');
            if (notificationContainer) {
                notificationContainer.classList.remove('show');
            }

            // Show public-only items
            const publicItems = navMenu.querySelectorAll('[data-auth="public"]');
            publicItems.forEach(item => {
                item.style.display = '';
            });
        }
    },

    // Logout function
    logout: function() {
        const confirmed = confirm('Are you sure you want to logout?');
        if (!confirmed) return;

        // Clear session
        StateManager.session.clear();
        
        // Clear any temp data
        StateManager.temp.clear();
        
        // Call API logout if needed
        if (typeof API !== 'undefined' && API.auth) {
            API.auth.logout().catch(() => {
                // Ignore errors if API is not available
            });
        }

        Toast.success('Logged out successfully');
        
        // Redirect to homepage
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 500);
    },

    // Initialize - call this on every page load
    init: function() {
        // Protect the route
        this.protect();
        
        // Update navigation
        this.updateNavigation();
    }
};

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    AuthGuard.init();
});

