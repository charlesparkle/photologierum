document.addEventListener('DOMContentLoaded', () => {

    // 1. Header Scrolled State
    const header = document.getElementById('navbar');

    const checkScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check

    // 2. Mobile Overlay Menu Logic
    const hamburger = document.getElementById('hamburger');
    const overlayMenu = document.getElementById('overlayMenu');
    const body = document.body;
    const mobileLinks = document.querySelectorAll('.nav-link-mobile');

    const toggleMenu = () => {
        const isOpen = overlayMenu.classList.contains('is-open');

        if (isOpen) {
            hamburger.classList.remove('is-active');
            overlayMenu.classList.remove('is-open');
            body.classList.remove('no-scroll');
        } else {
            hamburger.classList.add('is-active');
            overlayMenu.classList.add('is-open');
            body.classList.add('no-scroll');
        }
    };

    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (overlayMenu.classList.contains('is-open')) {
                toggleMenu();
            }
        });
    });

    // 3. Smooth Scrolling for Anchor Links
    const allAnchorLinks = document.querySelectorAll('a[href^="#"]');

    allAnchorLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                e.preventDefault();
                // Get header height to offset
                const headerHeight = header.offsetHeight;

                window.scrollTo({
                    top: targetSection.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Scroll Spy (Highlight active nav link)
    const sections = document.querySelectorAll('section, header');
    const navLinksDesktop = document.querySelectorAll('.nav-links a');
    const navLinksMobile = document.querySelectorAll('.nav-links-mobile a');

    const updateActiveLink = (id) => {
        const updateLinks = (links) => {
            links.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        };
        updateLinks(navLinksDesktop);
        updateLinks(navLinksMobile);
    };

    // Use Intersection Observer for better performance and accuracy
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -79% 0px', // Triggers when section is in top 20% of viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.id) {
                updateActiveLink(entry.target.id);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 5. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                // Optional: unobserve after revealing if you only want it to reveal once
                // observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 6. WhatsApp Booking Logic
    const bookButtons = document.querySelectorAll('.btn-book');

    bookButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const packageName = this.getAttribute('data-package') || 'Sesi Foto Umum';
            const waNumber = "6281991168686";

            const message = `Halo Admin Photologie.rum, saya tertarik dan ingin menanyakan ketersediaan jadwal untuk:\n\n*Paket:* ${packageName}\n\nKira-kira untuk tanggal terdekat ada slot kosong di jam berapa ya? Terima kasih.`;

            const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
            window.open(waUrl, '_blank');
        });
    });
});