// Swipe Gesture Handler for Like/Pass

const SwipeHandler = {
    currentCard: null,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    isDragging: false,
    threshold: 50,

    init: function(container) {
        const cards = container.querySelectorAll('.profile-card');
        cards.forEach(card => {
            this.attachSwipeListeners(card);
        });
    },

    attachSwipeListeners: function(card) {
        let startX, startY, currentX, currentY;
        let isDragging = false;

        // Touch events
        card.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isDragging = true;
            card.style.transition = 'none';
        });

        card.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            currentX = e.touches[0].clientX;
            currentY = e.touches[0].clientY;
            
            const deltaX = currentX - startX;
            const deltaY = currentY - startY;
            
            card.style.transform = `translate(${deltaX}px, ${deltaY}px) rotate(${deltaX * 0.1}deg)`;
            card.style.opacity = 1 - Math.abs(deltaX) / 300;
        });

        card.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;
            card.style.transition = 'all 0.3s ease';
            
            const deltaX = currentX - startX;
            const deltaY = currentY - startY;
            
            if (Math.abs(deltaX) > this.threshold) {
                if (deltaX > 0) {
                    this.handleLike(card);
                } else {
                    this.handlePass(card);
                }
            } else {
                card.style.transform = '';
                card.style.opacity = '1';
            }
        });

        // Mouse events for desktop
        card.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            startY = e.clientY;
            isDragging = true;
            card.style.transition = 'none';
            card.style.cursor = 'grabbing';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging || !card.parentElement) return;
            currentX = e.clientX;
            currentY = e.clientY;
            
            const deltaX = currentX - startX;
            const deltaY = currentY - startY;
            
            card.style.transform = `translate(${deltaX}px, ${deltaY}px) rotate(${deltaX * 0.1}deg)`;
            card.style.opacity = 1 - Math.abs(deltaX) / 300;
        });

        document.addEventListener('mouseup', () => {
            if (!isDragging) return;
            isDragging = false;
            card.style.transition = 'all 0.3s ease';
            card.style.cursor = 'grab';
            
            const deltaX = currentX - startX;
            
            if (Math.abs(deltaX) > this.threshold) {
                if (deltaX > 0) {
                    this.handleLike(card);
                } else {
                    this.handlePass(card);
                }
            } else {
                card.style.transform = '';
                card.style.opacity = '1';
            }
        });
    },

    handleLike: function(card) {
        card.style.transform = 'translateX(100vw) rotate(30deg)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            const profileId = card.dataset.profileId;
            if (profileId) {
                API.matches.like(profileId).then(result => {
                    if (result.success) {
                        Toast.success('Profile liked!');
                        Notifications.add({
                            type: 'like',
                            message: 'You liked a profile'
                        });
                    }
                });
            }
            card.remove();
        }, 300);
    },

    handlePass: function(card) {
        card.style.transform = 'translateX(-100vw) rotate(-30deg)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            const profileId = card.dataset.profileId;
            if (profileId) {
                API.matches.pass(profileId);
            }
            card.remove();
        }, 300);
    }
};

