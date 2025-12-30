// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for header height
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real implementation, you would send the form data to a server
        // For now, we'll just show a success message
        const formData = new FormData(contactForm);
        const formValues = {};
        
        formData.forEach((value, key) => {
            formValues[key] = value;
        });
        
        console.log('Form submitted with values:', formValues);
        
        // Show success message
        contactForm.innerHTML = '<div class="success-message"><h3>Thank you for your message!</h3><p>We will get back to you as soon as possible.</p></div>';
    });
}

// Add scroll event listener for header styling
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
        header.style.padding = '15px 0';
    } else {
        header.style.backgroundColor = 'var(--primary-color)';
        header.style.padding = '20px 0';
    }
});

// Add animation to service cards when they come into view
const observeElements = (elements, className) => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(className);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => {
        observer.observe(element);
    });
};

// Apply animations when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Add a class for CSS animations
    const serviceCards = document.querySelectorAll('.service-card');
    const clientCards = document.querySelectorAll('.client-card');
    const founderCards = document.querySelectorAll('.founder-card');
    
    // Add initial hidden class in JavaScript to prevent flash on page load
    [...serviceCards, ...clientCards, ...founderCards].forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Observe and animate elements
    observeElements(serviceCards, 'animate-in');
    observeElements(clientCards, 'animate-in');
    observeElements(founderCards, 'animate-in');
    
    // Animation class handler - this is the fixed part
    document.addEventListener('animationend', (e) => {
        if (e.target.classList.contains('animate-in')) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
        }
    });
    
    // Fix: Directly make elements visible when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe all cards
    [...serviceCards, ...clientCards, ...founderCards].forEach(card => {
        observer.observe(card);
    });
});