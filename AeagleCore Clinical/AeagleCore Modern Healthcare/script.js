/**
 * Aeaglecore Clinical - Application Logic
 * Features: Dark/Light Theme Switcher, Mobile Navigation, Sticky Header, Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Element Selectors ---
    const htmlElement = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const hamburgerIcon = hamburger.querySelector('i');
    const navLinks = document.getElementById('nav-links');
    const navLinkItems = document.querySelectorAll('.nav-links a');
    
    const appointmentForm = document.getElementById('appointment-form');

    // ==========================================================================
    // 1. Theme Switcher (Light / Dark Mode)
    // ==========================================================================
    
    // Check saved local storage theme preference
    const savedTheme = localStorage.getItem('aeaglecore-theme');
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        // Fallback to system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const defaultTheme = prefersDark ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', defaultTheme);
        updateThemeIcon(defaultTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('aeaglecore-theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
        } else {
            themeIcon.className = 'fa-solid fa-moon';
        }
    }

    // ==========================================================================
    // 2. Mobile Drawer Navigation
    // ==========================================================================
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const isOpen = navLinks.classList.contains('active');
        
        hamburgerIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    });

    // Close mobile drawer when clicking a navigation link
    navLinkItems.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburgerIcon.className = 'fa-solid fa-bars';
                document.body.style.overflow = 'auto';
            }
        });
    });

    // ==========================================================================
    // 3. Navbar Scroll Shadow Effect
    // ==========================================================================
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 4. Appointment Form Validation & Submission
    // ==========================================================================
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = appointmentForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Simple user feedback simulation
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

            setTimeout(() => {
                alert('Thank you! Your appointment request has been successfully submitted. Our clinical team will reach out to confirm your details shortly.');
                
                appointmentForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 1200);
        });
    }
});