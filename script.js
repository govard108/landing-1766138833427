document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Mobile Menu Toggle logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuLinks = mobileMenu.querySelectorAll('a');
    let isMenuOpen = false;

    // Toggle menu
    menuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.remove('hidden');
            // Change icon to X
            menuBtn.innerHTML = '<i data-lucide="x" class="w-7 h-7"></i>';
        } else {
            mobileMenu.classList.add('hidden');
            // Change icon back to Menu
            menuBtn.innerHTML = '<i data-lucide="menu" class="w-7 h-7"></i>';
        }
        lucide.createIcons();
    });

    // Close mobile menu when a link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            isMenuOpen = false;
            mobileMenu.classList.add('hidden');
            menuBtn.innerHTML = '<i data-lucide="menu" class="w-7 h-7"></i>';
            lucide.createIcons();
        });
    });

    // Header Scroll Effect (Background transparency)
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md');
            header.classList.replace('bg-white/90', 'bg-white/95');
        } else {
            header.classList.remove('shadow-md');
            header.classList.replace('bg-white/95', 'bg-white/90');
        }
    });

    // Form Submission Handler
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simple validation simulation
            const btn = bookingForm.querySelector('button');
            const originalText = btn.innerText;
            
            // Disable button
            btn.disabled = true;
            btn.innerText = 'Отправка...';
            btn.classList.add('opacity-75');
            
            // Simulate API call
            setTimeout(() => {
                btn.innerText = 'Заявка отправлена!';
                btn.classList.remove('bg-primary', 'hover:bg-yellow-600');
                btn.classList.add('bg-green-600', 'hover:bg-green-700');
                
                // Reset form
                bookingForm.reset();
                
                // Reset button after delay
                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerText = originalText;
                    btn.classList.remove('bg-green-600', 'hover:bg-green-700', 'opacity-75');
                    btn.classList.add('bg-primary', 'hover:bg-yellow-600');
                }, 3000);
            }, 1500);
        });
    }
});