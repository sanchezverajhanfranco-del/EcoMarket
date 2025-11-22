
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const current = location.pathname.split('/').pop();
    document.querySelectorAll('.nav-link').forEach(enlace => {
        if (enlace.getAttribute('href') === current) {
            enlace.classList.add('active');
        }
    });
});