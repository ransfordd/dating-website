// Super Like Functionality

const SuperLike = {
    init: function() {
        this.addSuperLikeButtons();
    },

    addSuperLikeButtons: function() {
        // Add super like button to profile cards
        document.addEventListener('DOMContentLoaded', () => {
            const profileCards = document.querySelectorAll('.profile-card');
            profileCards.forEach(card => {
                const actions = card.querySelector('.profile-actions') || card.querySelector('[style*="margin-top"]');
                if (actions && !actions.querySelector('.super-like-btn')) {
                    const superLikeBtn = document.createElement('button');
                    superLikeBtn.className = 'super-like-btn';
                    superLikeBtn.innerHTML = '⭐ Super Like';
                    superLikeBtn.onclick = (e) => {
                        e.stopPropagation();
                        this.handleSuperLike(card);
                    };
                    actions.appendChild(superLikeBtn);
                }
            });
        });
    },

    handleSuperLike: async function(card) {
        const profileId = card.dataset.profileId || card.closest('[data-profile-id]')?.dataset.profileId;
        
        if (!profileId) {
            Toast.error('Profile ID not found');
            return;
        }

        // Show confirmation
        const confirmed = confirm('Use a Super Like? You have limited Super Likes per day.');
        if (!confirmed) return;

        // Show loading
        const loading = Components.Loading.inline();
        card.querySelector('.super-like-btn')?.appendChild(loading);

        try {
            const result = await API.matches.superLike(profileId);
            if (result.success) {
                Toast.success('Super Like sent! ⭐');
                Notifications.add({
                    type: 'super_like',
                    message: 'You sent a Super Like!',
                    action: () => window.location.href = 'messages.html'
                });

                // Animate card
                card.style.animation = 'superLikePulse 0.5s ease';
                setTimeout(() => {
                    card.style.animation = '';
                }, 500);
            } else {
                Toast.error(result.error || 'Failed to send Super Like');
            }
        } catch (error) {
            Toast.error('An error occurred');
        } finally {
            loading.remove();
        }
    }
};

// Initialize
SuperLike.init();

