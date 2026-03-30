// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Download counter
let downloads = 0;
document.querySelector('.cta-btn').addEventListener('click', () => {
    downloads++;
    console.log(`EA Downloaded ${downloads} times! 🚀`);
});