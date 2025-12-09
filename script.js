function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

// UI/UX Design Card Advanced Carousel Animation
document.addEventListener('DOMContentLoaded', function () {
    const scrollWrapper = document.querySelector('.uiux-scroll-wrapper');
    const cards = document.querySelectorAll('.uiux-design-card');

    if (scrollWrapper && cards.length > 0) {
        let currentIndex = 0;
        let autoScrollInterval;
        let isUserInteracting = false;

        // Function to scroll to a specific card with smooth animation
        function scrollToCard(index) {
            const card = cards[index];
            const cardWidth = card.offsetWidth;
            const gap = 24; // 1.5rem gap
            const scrollPosition = (cardWidth + gap) * index;

            scrollWrapper.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });

            // Update active state
            updateActiveCard(index);
        }

        // Update active card with animation
        function updateActiveCard(index) {
            cards.forEach((card, i) => {
                if (i === index) {
                    card.classList.add('active-card');
                    // Fade in animation
                    card.style.animation = 'fadeInScale 0.6s ease-out forwards';
                } else {
                    card.classList.remove('active-card');
                    card.style.animation = 'fadeOut 0.4s ease-out forwards';
                }
            });
        }

        // Auto-scroll carousel
        function startAutoScroll() {
            autoScrollInterval = setInterval(() => {
                if (!isUserInteracting) {
                    currentIndex = (currentIndex + 1) % cards.length;
                    scrollToCard(currentIndex);
                }
            }, 3500); // Change card every 3.5 seconds
        }

        // Stop auto-scroll on user interaction
        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }

        // Intersection Observer for scroll position detection
        const observerOptions = {
            root: scrollWrapper,
            threshold: 0.6,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(cards).indexOf(entry.target);
                    currentIndex = index;
                    updateActiveCard(index);
                }
            });
        }, observerOptions);

        // Observe all cards
        cards.forEach(card => observer.observe(card));

        // Enhanced mouse wheel scroll
        scrollWrapper.addEventListener('wheel', (e) => {
            if (Math.abs(e.deltaY) > 0) {
                e.preventDefault();
                isUserInteracting = true;
                stopAutoScroll();
                scrollWrapper.scrollLeft += e.deltaY * 0.8;

                // Resume auto-scroll after user stops interacting
                setTimeout(() => {
                    isUserInteracting = false;
                    startAutoScroll();
                }, 5000);
            }
        }, { passive: false });

        // Pause on hover
        scrollWrapper.addEventListener('mouseenter', () => {
            isUserInteracting = true;
            stopAutoScroll();
        });

        scrollWrapper.addEventListener('mouseleave', () => {
            isUserInteracting = false;
            startAutoScroll();
        });

        // Touch events for mobile
        let touchStartX = 0;
        scrollWrapper.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            isUserInteracting = true;
            stopAutoScroll();
        });

        scrollWrapper.addEventListener('touchend', () => {
            setTimeout(() => {
                isUserInteracting = false;
                startAutoScroll();
            }, 3000);
        });

        // Initialize with first card active
        updateActiveCard(0);

        // Start auto-scroll
        startAutoScroll();
    }
});
