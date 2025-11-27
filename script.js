// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with animation classes
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Trigger initial animations for hero section
    const heroFadeIn = document.querySelector('#home .fade-in');
    if (heroFadeIn) {
        setTimeout(() => {
            heroFadeIn.classList.add('visible');
        }, 100);
    }
});

// Form Validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName() {
    if (nameInput.value.trim() === '') {
        nameError.classList.remove('hidden');
        nameInput.classList.add('border-red-400');
        return false;
    } else {
        nameError.classList.add('hidden');
        nameInput.classList.remove('border-red-400');
        return true;
    }
}

function validateEmail() {
    if (emailInput.value.trim() === '') {
        emailError.textContent = 'Email is required';
        emailError.classList.remove('hidden');
        emailInput.classList.add('border-red-400');
        return false;
    } else if (!emailRegex.test(emailInput.value)) {
        emailError.textContent = 'Please enter a valid email address';
        emailError.classList.remove('hidden');
        emailInput.classList.add('border-red-400');
        return false;
    } else {
        emailError.classList.add('hidden');
        emailInput.classList.remove('border-red-400');
        return true;
    }
}

function validateMessage() {
    if (messageInput.value.trim() === '') {
        messageError.classList.remove('hidden');
        messageInput.classList.add('border-red-400');
        return false;
    } else {
        messageError.classList.add('hidden');
        messageInput.classList.remove('border-red-400');
        return true;
    }
}

// Real-time validation
if (nameInput) {
    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim() !== '') {
            nameError.classList.add('hidden');
            nameInput.classList.remove('border-red-400');
        }
    });
}

if (emailInput) {
    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', () => {
        if (emailRegex.test(emailInput.value)) {
            emailError.classList.add('hidden');
            emailInput.classList.remove('border-red-400');
        }
    });
}

if (messageInput) {
    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', () => {
        if (messageInput.value.trim() !== '') {
            messageError.classList.add('hidden');
            messageInput.classList.remove('border-red-400');
        }
    });
}

// Form submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isMessageValid) {
            // Hide any previous success message
            formSuccess.classList.add('hidden');
            
            // Simulate form submission (in real app, you'd send to a server)
            setTimeout(() => {
                formSuccess.classList.remove('hidden');
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.add('hidden');
                }, 5000);
            }, 500);
        }
    });
}

// Navbar background on scroll
let lastScroll = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('bg-neutral-dark/90');
    } else {
        navbar.classList.remove('bg-neutral-dark/90');
    }
    
    lastScroll = currentScroll;
});

// Add glow effect on input focus
const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.style.boxShadow = '0 0 20px rgba(99, 102, 241, 0.3)';
    });
    
    input.addEventListener('blur', () => {
        input.style.boxShadow = '';
    });
});

// Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
}

// Observe counter elements
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            animateCounter(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

// Resume Download Handler
const downloadResumeBtn = document.getElementById('downloadResume');
if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create a simple resume PDF or link to actual resume
        // For now, we'll create a download link
        // Replace 'resume.pdf' with your actual resume file path
        const resumeUrl = 'resume.pdf'; // Update this with your actual resume file
        
        // Create temporary link element
        const link = document.createElement('a');
        link.href = resumeUrl;
        link.download = 'Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show success message
        const btnIcon = downloadResumeBtn.querySelector('i');
        const btnText = downloadResumeBtn.querySelector('span');
        if (btnIcon && btnText) {
            btnIcon.className = 'fas fa-check';
            btnText.textContent = ' Downloaded!';
            downloadResumeBtn.style.color = '#2DD4BF';
            
            setTimeout(() => {
                btnIcon.className = 'fas fa-download';
                btnText.textContent = 'Download Resume';
                downloadResumeBtn.style.color = '';
            }, 2000);
        }
    });
}

// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
});

