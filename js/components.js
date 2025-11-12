// Reusable Components

const Components = {
    // Modal Component
    Modal: {
        create: function(title, content, footer = null) {
            const overlay = document.createElement('div');
            overlay.className = 'modal-overlay';
            overlay.setAttribute('role', 'dialog');
            overlay.setAttribute('aria-modal', 'true');
            overlay.setAttribute('aria-labelledby', 'modal-title');

            const modal = document.createElement('div');
            modal.className = 'modal';

            const header = document.createElement('div');
            header.className = 'modal-header';
            header.innerHTML = `
                <h2 class="modal-title" id="modal-title">${sanitizeHTML(title)}</h2>
                <button class="modal-close" aria-label="Close modal">&times;</button>
            `;

            const body = document.createElement('div');
            body.className = 'modal-body';
            if (typeof content === 'string') {
                body.innerHTML = content;
            } else {
                body.appendChild(content);
            }

            modal.appendChild(header);
            modal.appendChild(body);

            if (footer) {
                const footerEl = document.createElement('div');
                footerEl.className = 'modal-footer';
                if (typeof footer === 'string') {
                    footerEl.innerHTML = footer;
                } else {
                    footerEl.appendChild(footer);
                }
                modal.appendChild(footerEl);
            }

            overlay.appendChild(modal);
            document.body.appendChild(overlay);

            // Close handlers
            const closeBtn = overlay.querySelector('.modal-close');
            const closeModal = () => {
                overlay.classList.remove('show');
                setTimeout(() => {
                    if (overlay.parentNode) {
                        overlay.parentNode.removeChild(overlay);
                    }
                }, 300);
            };

            closeBtn.addEventListener('click', closeModal);
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    closeModal();
                }
            });

            // ESC key
            const escHandler = (e) => {
                if (e.key === 'Escape') {
                    closeModal();
                    document.removeEventListener('keydown', escHandler);
                }
            };
            document.addEventListener('keydown', escHandler);

            // Show modal
            setTimeout(() => overlay.classList.add('show'), 10);

            return {
                element: overlay,
                close: closeModal,
                updateContent: function(newContent) {
                    if (typeof newContent === 'string') {
                        body.innerHTML = newContent;
                    } else {
                        body.innerHTML = '';
                        body.appendChild(newContent);
                    }
                }
            };
        }
    },

    // Tooltip Component
    Tooltip: {
        create: function(element, text, position = 'top') {
            const tooltip = document.createElement('span');
            tooltip.className = 'tooltip';
            tooltip.setAttribute('aria-label', text);

            const tooltipText = document.createElement('span');
            tooltipText.className = 'tooltip-text';
            tooltipText.textContent = text;
            tooltipText.style.bottom = position === 'top' ? '125%' : 'auto';
            tooltipText.style.top = position === 'bottom' ? '125%' : 'auto';

            // Wrap element
            const parent = element.parentNode;
            parent.insertBefore(tooltip, element);
            tooltip.appendChild(element);
            tooltip.appendChild(tooltipText);

            return tooltip;
        }
    },

    // Dropdown Component
    Dropdown: {
        create: function(trigger, items, options = {}) {
            const dropdown = document.createElement('div');
            dropdown.className = 'dropdown';

            const toggle = document.createElement('div');
            toggle.className = 'dropdown-toggle';
            if (typeof trigger === 'string') {
                toggle.innerHTML = trigger;
            } else {
                toggle.appendChild(trigger);
            }

            const menu = document.createElement('div');
            menu.className = 'dropdown-menu';
            menu.setAttribute('role', 'menu');

            items.forEach(item => {
                const menuItem = document.createElement('a');
                menuItem.className = `dropdown-item ${item.className || ''}`;
                menuItem.href = item.href || '#';
                menuItem.textContent = item.text;
                menuItem.setAttribute('role', 'menuitem');
                if (item.onClick) {
                    menuItem.addEventListener('click', (e) => {
                        e.preventDefault();
                        item.onClick();
                        menu.classList.remove('show');
                    });
                }
                menu.appendChild(menuItem);
            });

            dropdown.appendChild(toggle);
            dropdown.appendChild(menu);

            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                menu.classList.toggle('show');
            });

            // Close on outside click
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target)) {
                    menu.classList.remove('show');
                }
            });

            return dropdown;
        }
    },

    // Loading Spinner
    Loading: {
        create: function(size = 'medium') {
            const spinner = document.createElement('div');
            spinner.className = `loading-spinner loading-${size}`;
            return spinner;
        },
        overlay: function() {
            const overlay = document.createElement('div');
            overlay.className = 'loading-overlay';
            overlay.innerHTML = '<div class="loading-spinner"></div>';
            return overlay;
        },
        inline: function() {
            const spinner = document.createElement('span');
            spinner.className = 'loading-inline';
            return spinner;
        }
    },

    // Skeleton Loader
    Skeleton: {
        create: function(type = 'text', count = 1) {
            const container = document.createElement('div');
            for (let i = 0; i < count; i++) {
                const skeleton = document.createElement('div');
                skeleton.className = `skeleton skeleton-${type}`;
                container.appendChild(skeleton);
            }
            return container;
        },
        card: function() {
            const card = document.createElement('div');
            card.className = 'skeleton-card';
            card.innerHTML = `
                <div class="skeleton skeleton-avatar" style="margin-bottom: 1rem;"></div>
                <div class="skeleton skeleton-title"></div>
                <div class="skeleton skeleton-text"></div>
                <div class="skeleton skeleton-text" style="width: 80%;"></div>
            `;
            return card;
        }
    }
};

