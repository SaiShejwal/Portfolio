// Sticky Navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('header');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(11, 11, 15, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
        navbar.style.borderBottom = 'none';
    } else {
        navbar.style.background = 'rgba(11, 11, 15, 0.9)';
        navbar.style.boxShadow = 'none';
        navbar.style.borderBottom = '1px solid var(--card-border)';
    }
});

// Typing Effect
document.addEventListener('DOMContentLoaded', () => {
    const titleElement = document.querySelector('.hero-subtitle');
    if (titleElement) {
        titleElement.innerHTML = '<span class="typing"></span><span class="typing-cursor" style="color: var(--primary-light);">|</span>';
        const typingSpan = titleElement.querySelector('.typing');
        const words = ['Web Developer', 'Programmer', 'Computer Science Engineering Student', 'Future Software Engineer'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                typingSpan.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingSpan.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = 100;
            if (isDeleting) {
                typeSpeed /= 2;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000; // Wait at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // Wait before typing new word
            }

            setTimeout(type, typeSpeed);
        }

        // Start typing effect
        setTimeout(type, 1000);

        // Blink cursor effect
        setInterval(() => {
            const cursor = titleElement.querySelector('.typing-cursor');
            if (cursor) {
                cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
            }
        }, 500);
    }
});

// Smooth Scrolling for Nav Links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80, // Offset for navbar
                behavior: 'smooth'
            });

            // Update active state
            document.querySelectorAll('nav a').forEach(a => a.style.color = 'var(--text-muted)');
            this.style.color = 'var(--text-main)';
        }
    });
});

// Scroll Reveal Animation
function reveal() {
    var reveals = document.querySelectorAll(".about-card, .skill-category, .project-card, .timeline-item, .contact-card, .contact-form, .section-header");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].style.opacity = "1";
            reveals[i].style.transform = "translateY(0)";
        }
    }
}

// Initial state for reveal
document.querySelectorAll(".about-card, .skill-category, .project-card, .timeline-item, .contact-card, .contact-form, .section-header").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease-out";
});

window.addEventListener("scroll", reveal);
reveal(); // Trigger once on load
