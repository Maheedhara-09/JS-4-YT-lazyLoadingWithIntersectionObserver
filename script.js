let imgs = document.querySelectorAll(".lazy-img");

const observer = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
        // Only act when image enters viewport
        if (entry.isIntersecting) {
            const img = entry.target;

            // Replace placeholder with actual image
            img.src = img.dataset.src;

            // Fade-in effect
            img.classList.add("loaded");

            // Stop observing once loaded
            observer.unobserve(img);
        }
    });
}, {
    root: null,       // viewport
    threshold: 0.1    // 10% visible
});

// Attach observer to each image
imgs.forEach(function (img) {
    observer.observe(img);
});
