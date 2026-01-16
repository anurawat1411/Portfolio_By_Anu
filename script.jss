// Create background stars
function createStars() {
    const starsContainer = document.getElementById('stars');
    if (!starsContainer) return;
    
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random size
        const size = Math.random() * 3;
        
        // Random position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        
        // Random animation delay
        const delay = Math.random() * 5;
        
        // Size styling
        if (size < 1) {
            star.style.width = '1px';
            star.style.height = '1px';
        } else if (size < 2) {
            star.style.width = '2px';
            star.style.height = '2px';
        } else {
            star.style.width = '3px';
            star.style.height = '3px';
        }
        
        // Position and animation
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;
        star.style.animationDelay = `${delay}s`;
        
        // Random purple shade
        const purpleValue = Math.floor(Math.random() * 60 + 160);
        star.style.backgroundColor = `rgb(${purpleValue}, 100, 255)`;
        
        starsContainer.appendChild(star);
    }
}

// Typing animation for "HELLO"
function typeHello() {
    const text = "HELLO";
    const typingElement = document.getElementById('typingText');
    if (!typingElement) return;
    
    let index = 0;
    
    function typeChar() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeChar, 150);
        }
    }
    
    // Start typing after big star appears
    setTimeout(typeChar, 1000);
}

// Initialize big star animation
function initBigStar() {
    const bigStar = document.getElementById('bigStar');
    if (!bigStar) return;
    
    // Make star slightly pulse continuously
    setInterval(() => {
        const scale = 0.95 + Math.random() * 0.1;
        const opacity = 0.5 + Math.random() * 0.2;
        bigStar.style.transform = `translate(-50%, -50%) scale(${scale})`;
        bigStar.style.opacity = opacity;
    }, 2000);
}

// Add subtle star twinkle effect
function addStarTwinkles() {
    setInterval(() => {
        const stars = document.querySelectorAll('.star');
        if (stars.length > 0) {
            const randomStar = stars[Math.floor(Math.random() * stars.length)];
            
            // Intensify random star
            randomStar.style.opacity = '1';
            randomStar.style.boxShadow = '0 0 20px rgb(199, 125, 255), 0 0 40px rgba(157, 78, 221, 0.4)';
            
            // Reset after delay
            setTimeout(() => {
                randomStar.style.opacity = '0.3';
                randomStar.style.boxShadow = '0 0 5px rgb(199, 125, 255)';
            }, 500);
        }
    }, 800);
}

// Mobile menu toggle
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    
    if (!menuToggle || !navLinks) return;
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close menu when clicking on a link
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Active navigation on scroll
function setActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Fade in sections on scroll
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.section-fade');
    
    if (fadeElements.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Back to top button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Form submission handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // In a real application, you would send this data to a server
        console.log('Contact form submitted:', data);
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        
        // Reset form
        this.reset();
    });
}

// Add parallax effect to background
function initParallax() {
    document.addEventListener('mousemove', (e) => {
        const stars = document.querySelector('.stars-container');
        const waves = document.querySelector('.purple-waves');
        
        if (stars) {
            const x = (window.innerWidth - e.pageX * 0.5) / 100;
            const y = (window.innerHeight - e.pageY * 0.5) / 100;
            stars.style.transform = `translate(${x}px, ${y}px)`;
        }
        
        if (waves) {
            const x = (e.pageX * -1 / 100);
            const y = (e.pageY * -1 / 100);
            waves.style.transform = `translate(${x}px, ${y}px)`;
        }
    });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    initBigStar();
    typeHello();
    initMobileMenu();
    setActiveNav();
    initScrollAnimations();
    initBackToTop();
    initContactForm();
    initParallax();
    
    // Start star twinkles after initial animations
    setTimeout(addStarTwinkles, 2000);
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
// Project details functions - Add at the bottom of your script.js
function showProjectDetails(projectId) {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeProjectDetails() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('projectModal');
    if (event.target == modal) {
        closeProjectDetails();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProjectDetails();
    }
});