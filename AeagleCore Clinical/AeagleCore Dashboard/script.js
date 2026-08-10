 document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements Mapping
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('page-title');
    
    // Form and Interactive Elements
    const contactForm = document.getElementById('contact-form');
    const profileForm = document.getElementById('profile-form');
    const clearNotiBtn = document.getElementById('clear-noti-btn');
    const notiBadge = document.getElementById('noti-badge');
    const darkmodeToggle = document.getElementById('darkmode-toggle');

    // SPA Navigation Handler
    window.switchTab = function(targetSectionId) {
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === targetSectionId) {
                section.classList.add('active');
            }
        });

        navButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-target') === targetSectionId) {
                btn.classList.add('active');
            }
        });

        // Set Clean Clean Readable Header Titles
        const formattedTitle = targetSectionId.charAt(0).toUpperCase() + targetSectionId.slice(1);
        pageTitle.innerText = formattedTitle === 'Settings' ? 'Settings & User Profile' : formattedTitle === 'Blog' ? 'Health Blog' : formattedTitle === 'Contact' ? 'Contact Us' : formattedTitle;
    };

    // Attach click events to nav sidebar elements
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const target = button.getAttribute('data-target');
            switchTab(target);
        });
    });

    // Clear Notification Mock Logic
    clearNotiBtn.addEventListener('click', () => {
        document.querySelectorAll('.noti-item').forEach(item => {
            item.classList.remove('unread');
        });
        notiBadge.style.display = 'none';
        alert('All notifications marked as read.');
    });

    // Contact Form submission mockup logic
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value;
        alert(`Thank you, ${name}! Your core feedback has been submitted successfully to aeaglecore.`);
        contactForm.reset();
    });

    // User Settings submission handler updating DOM instantly
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const updatedName = document.getElementById('username').value;
        const updatedEmail = document.getElementById('useremail').value;

        // Apply changes instantly across placeholders
        document.getElementById('display-name').innerText = updatedName;
        document.getElementById('display-email').innerText = updatedEmail;

        alert('Profile details updating successfully in aeaglecore.');
    });

    // Dark mode experimental behavior toggler
    darkmodeToggle.addEventListener('change', (e) => {
        if(e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    });
});