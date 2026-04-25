// 1. Menu Mobile (Hamburger)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('toggle');
});

// Menutup menu jika salah satu link diklik
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});

// 2. Animasi Muncul saat di-Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // Jika elemen masuk ke dalam layar, tambahkan class 'show'
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { 
    threshold: 0.1 // Mulai animasi saat elemen terlihat 10%
});

// Memantau semua elemen yang punya class 'hidden'
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));