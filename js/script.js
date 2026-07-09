/* ============================================
   Mica Klinik – JavaScript
   Navigation, Scroll-Effekte, Banner
   ============================================ */

'use strict';

document.addEventListener('DOMContentLoaded', function () {

    /* ---------- Hamburger Menü ---------- */
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        nav.classList.toggle('open');
    });

    /* Navigation schließen nach Klick auf Link (mobile) */
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            nav.classList.remove('open');
        });
    });

    /* ---------- Header Schatten bei Scroll ---------- */
    const header = document.getElementById('header');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ---------- Aktiven Nav-Link markieren ---------- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 120; /* Offset für Header */

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    /* ---------- Smooth Scroll für Nav-Links (Fallback) ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header.offsetHeight + 10;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

});

/* ---------- Banner schließen ---------- */
function closeBanner() {
    const banner = document.getElementById('constructionBanner');
    if (banner) {
        banner.style.display = 'none';
        /* Header-Position anpassen */
        const header = document.getElementById('header');
        if (header) {
            header.style.top = '0';
        }
        document.body.style.paddingTop = '60px';
    }
}