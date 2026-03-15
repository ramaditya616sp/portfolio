// Initialize AOS
AOS.init({
    duration: 1000,
    once: true
});

// Typed.js for role
var typed = new Typed('#typed', {
    strings: ['Cybersecurity Enthusiast', 'Ethical Hacker', 'Network Security Specialist', 'Secure Coder'],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true
});

// Counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 30);
    });
}

// Progress bar animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach((bar, index) => {
        const percentages = [80, 70, 75, 65, 70, 60]; // Corresponding to skills
        const percentage = percentages[index] || 80;
        const offset = 283 - (283 * percentage / 100);
        setTimeout(() => {
            bar.style.strokeDashoffset = offset;
        }, 500 + index * 200);
    });
}

// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const statusDiv = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            statusDiv.innerHTML = '<div class="status-message loading">Sending your message...</div>';
            
            // Prepare form data
            const formData = new FormData(form);
            
            // Submit form using fetch
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Success
                    statusDiv.innerHTML = '<div class="status-message success">Message sent successfully! I\'ll get back to you soon.</div>';
                    form.reset();
                } else {
                    // Error
                    statusDiv.innerHTML = '<div class="status-message error">Failed to send message. Please try again or contact me directly.</div>';
                }
            })
            .catch(error => {
                // Network error
                statusDiv.innerHTML = '<div class="status-message error">Network error. Please check your connection and try again.</div>';
                console.error('Form submission error:', error);
            })
            .finally(() => {
                // Reset button
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
                
                // Clear status message after 5 seconds
                setTimeout(() => {
                    statusDiv.innerHTML = '';
                }, 5000);
            });
        });
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.id === 'hero') {
                animateCounters();
            } else if (entry.target.id === 'skills') {
                animateProgressBars();
            } else if (entry.target.id === 'about') {
                typeTerminal();
            }
        }
    });
}, observerOptions);

observer.observe(document.getElementById('hero'));
observer.observe(document.getElementById('skills'));