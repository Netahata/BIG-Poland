document.addEventListener('DOMContentLoaded', () => {

    // ======================================================
    // 1. CUSTOM CURSOR GLOW
    // ======================================================
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            });
        });
    }

    // ======================================================
    // 2. STICKY HEADER
    // ======================================================
    const header = document.getElementById('header');
    if (header) {
        const onScroll = () => {
            header.classList.toggle('header--scrolled', window.scrollY > 60);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // ======================================================
    // 3. MOBILE HAMBURGER MENU
    // ======================================================
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('mainNav');
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            nav.classList.toggle('open');
            document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
        });

        // Close nav when a link is clicked
        nav.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                nav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ======================================================
    // 4. SCROLL REVEAL ANIMATIONS
    // ======================================================
    const revealEls = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealEls.forEach(el => el.classList.add('visible'));
    }

    // ======================================================
    // 5. PARALLAX — ABOUT SECTION BACKGROUND
    // ======================================================
    const parallaxBg = document.querySelector('.parallax-bg');
    if (parallaxBg) {
        const onParallaxScroll = () => {
            const rect = parallaxBg.parentElement.getBoundingClientRect();
            const offset = rect.top * 0.2;
            parallaxBg.style.transform = `translateY(${offset}px)`;
        };
        window.addEventListener('scroll', onParallaxScroll, { passive: true });
        onParallaxScroll();
    }

    // ======================================================
    // 6. CITY CARDS + MAP SYNC
    // ======================================================
    const cityCards = document.querySelectorAll('.city-card');
    const voivPaths  = document.querySelectorAll('.voiv');
    const activePin  = document.getElementById('activePin');

    // Map city → voivodeship name → pin coordinates [cx, cy]
    const cityData = {
        gorzow:    { voiv: 'lubuskie',             pin: [76,  158] },
        lubin:     { voiv: 'dolnoslaskie',          pin: [128, 254] },
        andrychow: { voiv: 'malopolskie',           pin: [290, 382] },
        ostroda:   { voiv: 'warminsko-mazurskie',   pin: [337,  80] },
    };

    function activateCity(cityId) {
        const data = cityData[cityId];
        if (!data) return;

        // Update cards
        cityCards.forEach(c => c.classList.toggle('active', c.dataset.city === cityId));

        // Highlight voivodeship
        voivPaths.forEach(p => p.classList.toggle('highlighted', p.dataset.voiv === data.voiv));

        // Move pin
        if (activePin) {
            activePin.setAttribute('transform', `translate(${data.pin[0]},${data.pin[1]})`);
        }
    }

    // Click
    cityCards.forEach(card => {
        card.addEventListener('click', () => activateCity(card.dataset.city));
        card.addEventListener('mouseenter', () => activateCity(card.dataset.city));
    });

    // Init first card
    activateCity('gorzow');

    // ======================================================
    // 7. ACTIVE NAV LINK ON SCROLL
    // ======================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href').includes(id));
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(section => sectionObserver.observe(section));

    // ======================================================
    // 8. NEWSLETTER FORM
    // ======================================================
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('.btn');
            btn.textContent = 'Zapisano! ✓';
            btn.style.background = '#22c55e';
            setTimeout(() => {
                btn.textContent = 'Zapisz się';
                btn.style.background = '';
                newsletterForm.reset();
            }, 3000);
        });
    }
});