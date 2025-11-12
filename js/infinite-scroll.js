// Infinite Scroll and Lazy Loading

const InfiniteScroll = {
    init: function(container, loadCallback) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    loadCallback();
                }
            });
        }, {
            rootMargin: '100px'
        });

        // Create sentinel element
        const sentinel = document.createElement('div');
        sentinel.className = 'scroll-sentinel';
        sentinel.style.height = '1px';
        container.appendChild(sentinel);
        observer.observe(sentinel);

        return sentinel;
    }
};

// Lazy load images
document.addEventListener('DOMContentLoaded', () => {
    lazyLoadImages();
    
    // Add loading="lazy" to all images
    const images = document.querySelectorAll('img:not([loading])');
    images.forEach(img => {
        img.setAttribute('loading', 'lazy');
        img.setAttribute('decoding', 'async');
    });
});

