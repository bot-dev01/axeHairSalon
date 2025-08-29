document.addEventListener('DOMContentLoaded', function () {
    const navTriggers = document.querySelectorAll('.nav-trigger');
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');

    // --- Page Navigation Logic ---
    function showPage(pageId) {
        // Hide all pages
        pages.forEach(page => page.classList.remove('active'));
        
        // Show the target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Update active state in nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + pageId) {
                link.classList.add('active');
            }
        });
        
        // Hide mobile menu after navigation
        mobileMenu.classList.add('hidden');
        
        // Scroll to top
        window.scrollTo(0, 0);
    }

    // --- Event Listeners for Navigation ---
    navTriggers.forEach(trigger => {
        trigger.addEventListener('click', function (e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            showPage(pageId);
        });
    });

    // --- Mobile Menu Toggle ---
    mobileMenuButton.addEventListener('click', function () {
        mobileMenu.classList.toggle('hidden');
    });

    // --- Booking Form Submission ---
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        
        // Basic validation
        if (bookingForm.checkValidity()) {
            formMessage.innerHTML = `<p class="text-green-600 font-semibold">Thank you, ${name}! Your request has been sent. We will call you shortly to confirm your appointment.</p>`;
            bookingForm.reset();
        } else {
            formMessage.innerHTML = `<p class="text-red-600 font-semibold">Please fill out all required fields.</p>`;
        }

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.innerHTML = '';
        }, 5000);
    });
    
    // Set minimum date for date input to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('date').setAttribute('min', today);
    
    // Show the initial page (Home)
    showPage('home');
});
