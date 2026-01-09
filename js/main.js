// Neduvannoor Village Website - Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('open');
            const isOpen = mobileMenu.classList.contains('open');
            mobileMenuBtn.setAttribute('aria-expanded', isOpen);
            
            // Animate hamburger to X
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (isOpen) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (mobileMenu && mobileMenuBtn && 
            !mobileMenu.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            mobileMenu.classList.remove('open');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            const spans = mobileMenuBtn.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Highlight Current Page in Navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html') ||
            (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Scroll Animation with Intersection Observer
    const scrollElements = document.querySelectorAll('.scroll-animate');
    
    if (scrollElements.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        scrollElements.forEach(el => observer.observe(el));
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Kerala Lamp Interaction
    const lamp = document.querySelector('.lamp-glow');
    if (lamp) {
        lamp.addEventListener('click', function() {
            this.style.animation = 'none';
            this.offsetHeight; // Trigger reflow
            this.style.animation = 'lampGlow 0.5s ease-in-out';
            setTimeout(() => {
                this.style.animation = 'lampGlow 3s ease-in-out infinite';
            }, 500);
        });
    }

    // Navbar Background on Scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('bg-opacity-95', 'shadow-lg');
                navbar.classList.remove('bg-opacity-80');
            } else {
                navbar.classList.remove('bg-opacity-95', 'shadow-lg');
                navbar.classList.add('bg-opacity-80');
            }
        });
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
                backToTopBtn.classList.add('opacity-100');
            } else {
                backToTopBtn.classList.add('opacity-0', 'pointer-events-none');
                backToTopBtn.classList.remove('opacity-100');
            }
        });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Traditional Greeting on Home Page
    if (currentPage === 'index.html' || currentPage === '') {
        setTimeout(() => {
            showGreeting();
        }, 1000);
    }

    function showGreeting() {
        const greeting = document.createElement('div');
        greeting.innerHTML = 'നമസ്കാരം! 🙏';
        greeting.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 ' +
            'bg-gradient-to-r from-yellow-600 to-yellow-500 text-green-900 ' +
            'px-8 py-4 rounded-2xl text-2xl font-bold z-50 shadow-2xl ' +
            'animate-fade-in-up';
        greeting.style.fontFamily = "'Noto Sans Malayalam', sans-serif";
        
        document.body.appendChild(greeting);
        
        setTimeout(() => {
            greeting.style.opacity = '0';
            greeting.style.transition = 'opacity 0.5s ease-out';
            setTimeout(() => greeting.remove(), 500);
        }, 2500);
    }

    // Add loading animation to images
    document.querySelectorAll('img').forEach(img => {
        if (!img.complete) {
            img.classList.add('opacity-0', 'transition-opacity', 'duration-500');
            img.addEventListener('load', function() {
                this.classList.remove('opacity-0');
            });
        }
    });

    // Print Page Functionality
    const printBtns = document.querySelectorAll('.print-page');
    printBtns.forEach(btn => {
        btn.addEventListener('click', () => window.print());
    });
});

// Utility: Format numbers with locale
function formatNumber(num) {
    return new Intl.NumberFormat('en-IN').format(num);
}

// Utility: Copy to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Simple Toast Notification
function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.className = 'fixed bottom-4 right-4 bg-green-800 text-white px-6 py-3 rounded-lg ' +
        'shadow-lg z-50 animate-fade-in-up';
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}
