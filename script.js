function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
}

if (localStorage.getItem('portfolio-theme') === 'dark') {
    document.body.classList.add('dark-mode');
}

// Contact Form Alert
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Success! Mahir will contact you soon.");
        contactForm.reset();
    });
}