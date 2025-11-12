// Dark Mode Functionality

const DarkMode = {
    init: function() {
        const theme = StateManager.preferences.getTheme();
        this.setTheme(theme);
        this.createToggle();
    },

    setTheme: function(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        StateManager.preferences.setTheme(theme);
        
        // Update meta theme-color
        let metaTheme = document.querySelector('meta[name="theme-color"]');
        if (!metaTheme) {
            metaTheme = document.createElement('meta');
            metaTheme.name = 'theme-color';
            document.head.appendChild(metaTheme);
        }
        metaTheme.content = theme === 'dark' ? '#1a1a2e' : '#ffffff';
    },

    toggle: function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
        Toast.info(`Switched to ${newTheme} mode`);
    },

    createToggle: function() {
        // Check if toggle already exists
        if (document.getElementById('dark-mode-toggle')) return;

        const toggle = document.createElement('button');
        toggle.id = 'dark-mode-toggle';
        toggle.className = 'dark-mode-toggle';
        toggle.setAttribute('aria-label', 'Toggle dark mode');
        toggle.innerHTML = '<span class="theme-icon">🌙</span>';
        
        // Add to navigation if it exists
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            const li = document.createElement('li');
            li.appendChild(toggle);
            navMenu.appendChild(li);
        } else {
            // Add to body if no nav menu
            toggle.style.position = 'fixed';
            toggle.style.bottom = '20px';
            toggle.style.right = '20px';
            toggle.style.zIndex = '1000';
            document.body.appendChild(toggle);
        }

        toggle.addEventListener('click', () => this.toggle());
        this.updateIcon();
    },

    updateIcon: function() {
        const toggle = document.getElementById('dark-mode-toggle');
        if (!toggle) return;
        const icon = toggle.querySelector('.theme-icon');
        const theme = document.documentElement.getAttribute('data-theme');
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    DarkMode.init();
});

