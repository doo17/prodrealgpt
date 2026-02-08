
document.addEventListener('DOMContentLoaded', () => {

    // Animasi scroll untuk elemen
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    // Tambahkan style untuk animasi di head
    const style = document.createElement('style');
    style.innerHTML = `
        .feature-card, .gallery-item {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .feature-card.show, .gallery-item.show {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
    
    // Amati semua elemen yang ingin dianimasikan
    const animatedElements = document.querySelectorAll('.feature-card, .gallery-item');
    animatedElements.forEach((el) => observer.observe(el));

});