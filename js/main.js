/**
 * Бюро Независимых Экспертиз — Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {

    // ==============================
    // 1. ХЕДЕР — тень при скролле
    // ==============================
    const header = document.getElementById('header');

    function handleHeaderScroll() {
        if (window.scrollY > 20) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();


    // ==============================
    // 2. БУРГЕР-МЕНЮ
    // ==============================
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu   = document.getElementById('navMenu');

    function openMenu() {
        burgerBtn.classList.add('active');
        navMenu.classList.add('active');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
    }

    if (burgerBtn && navMenu) {

        burgerBtn.addEventListener('click', function () {
            if (navMenu.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Закрываем при клике на ссылку
        navMenu.querySelectorAll('.header__nav-link').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        // Закрываем по Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        /*
         * Закрываем по клику на затемнённый оверлей (body::before).
         * Т.к. ::before — псевдоэлемент, клик на него регистрируется на body.
         * Проверяем: клик был вне шапки — значит попал в оверлей.
         */
        document.addEventListener('click', function (e) {
            if (
                navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !burgerBtn.contains(e.target)
            ) {
                closeMenu();
            }
        });
    }


    // ==============================
    // 3. FAB-КНОПКА СВЯЗИ
    // ==============================
    const contactFab    = document.getElementById('contactFab');
    const contactFabBtn = document.getElementById('contactFabBtn');

    if (contactFab && contactFabBtn) {
        contactFabBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            contactFab.classList.toggle('active');
        });

        document.addEventListener('click', function (e) {
            if (!contactFab.contains(e.target)) {
                contactFab.classList.remove('active');
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                contactFab.classList.remove('active');
            }
        });
    }


    // ==============================
    // 4. АНИМАЦИИ ПРИ ПРОКРУТКЕ
    // ==============================
    const animatableSelectors = [
        '.advantage-card',
        '.service-preview-card',
        '.process__step',
        '.service-block',
        '.stat-card',
        '.principle-card',
        '.for-whom__card',
        '.contact-card',
        '.contacts__info-card'
    ];

    animatableSelectors.forEach(function (selector) {
        document.querySelectorAll(selector).forEach(function (el) {
            el.classList.add('animate-on-scroll');
        });
    });

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
            observer.observe(el);
        });
    } else {
        document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
            el.classList.add('animated');
        });
    }


    // ==============================
    // 5. ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ
    // ==============================
    document.querySelectorAll('a[href*="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href.startsWith('#') || (href.includes('#') && href.split('#')[0] === '')) {
                const targetId = href.includes('#') ? href.split('#')[1] : null;
                if (targetId) {
                    const target = document.getElementById(targetId);
                    if (target) {
                        e.preventDefault();
                        const headerHeight  = header ? header.offsetHeight : 72;
                        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                    }
                }
            }
        });
    });


    // ==============================
    // 6. ЯКОРЬ ПРИ ЗАГРУЗКЕ
    // ==============================
    if (window.location.hash) {
        setTimeout(function () {
            const targetId = window.location.hash.substring(1);
            const target   = document.getElementById(targetId);
            if (target) {
                const headerHeight   = header ? header.offsetHeight : 72;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        }, 300);
    }

});