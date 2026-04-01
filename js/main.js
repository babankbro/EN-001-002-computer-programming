/* ========================================
   Computer Programming Teaching Materials
   Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Load saved theme or detect system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark');
            localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
            // Re-render Lucide icons after toggle
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });
    }

    // --- Header scroll effect ---
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scrollTopBtn');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Header shadow
        if (header) {
            if (scrollY > 10) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Scroll to top button
        if (scrollTopBtn) {
            if (scrollY > 400) {
                scrollTopBtn.classList.remove('hidden');
                scrollTopBtn.classList.add('animate-fade-in');
            } else {
                scrollTopBtn.classList.add('hidden');
                scrollTopBtn.classList.remove('animate-fade-in');
            }
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    // Scroll to top
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('hidden');
            if (isOpen) {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('open');
            } else {
                mobileMenu.classList.remove('hidden');
                mobileMenu.classList.add('open');
                // Close search bar when opening menu
                const mobileSearchBar = document.getElementById('mobileSearchBar');
                if (mobileSearchBar) {
                    mobileSearchBar.classList.add('hidden');
                    mobileSearchBar.classList.remove('open');
                }
            }
        });

        // Close menu when clicking a link
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('open');
            });
        });
    }

    // --- Mobile Search Toggle ---
    const searchToggleBtn = document.getElementById('searchToggleBtn');
    const mobileSearchBar = document.getElementById('mobileSearchBar');

    if (searchToggleBtn && mobileSearchBar) {
        searchToggleBtn.addEventListener('click', () => {
            const isOpen = !mobileSearchBar.classList.contains('hidden');
            if (isOpen) {
                mobileSearchBar.classList.add('hidden');
                mobileSearchBar.classList.remove('open');
            } else {
                mobileSearchBar.classList.remove('hidden');
                mobileSearchBar.classList.add('open');
                const input = mobileSearchBar.querySelector('input');
                if (input) input.focus();
                // Close menu when opening search
                if (mobileMenu) {
                    mobileMenu.classList.add('hidden');
                    mobileMenu.classList.remove('open');
                }
            }
        });
    }

    // --- Search / Filter Modules ---
    const searchInputDesktop = document.getElementById('searchInputDesktop');
    const searchInputMobile = document.getElementById('searchInputMobile');
    const modulesGrid = document.getElementById('modulesGrid');
    const noResults = document.getElementById('noResults');
    const moduleCards = document.querySelectorAll('.module-card');

    function filterModules(query) {
        const q = query.toLowerCase().trim();
        let visibleCount = 0;

        moduleCards.forEach(card => {
            const keywords = (card.dataset.keywords || '').toLowerCase();
            const title = card.querySelector('h4')?.textContent?.toLowerCase() || '';
            const subtitle = card.querySelector('.text-sm.font-medium')?.textContent?.toLowerCase() || '';
            const description = card.querySelector('.line-clamp-2')?.textContent?.toLowerCase() || '';
            const moduleNum = card.dataset.module || '';

            const searchText = `${keywords} ${title} ${subtitle} ${description} ${moduleNum}`;

            if (!q || searchText.includes(q)) {
                card.classList.remove('search-hidden');
                visibleCount++;
            } else {
                card.classList.add('search-hidden');
            }
        });

        // Show/hide no results
        if (noResults) {
            if (visibleCount === 0 && q) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
            }
        }
    }

    // Sync both search inputs
    function setupSearch(input) {
        if (!input) return;
        input.addEventListener('input', (e) => {
            const value = e.target.value;
            filterModules(value);
            // Sync other input
            if (input === searchInputDesktop && searchInputMobile) {
                searchInputMobile.value = value;
            } else if (input === searchInputMobile && searchInputDesktop) {
                searchInputDesktop.value = value;
            }
        });
    }

    setupSearch(searchInputDesktop);
    setupSearch(searchInputMobile);

    // --- Keyboard shortcut: Ctrl+K or Cmd+K to focus search ---
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (window.innerWidth >= 768 && searchInputDesktop) {
                searchInputDesktop.focus();
                searchInputDesktop.select();
            } else if (searchToggleBtn) {
                searchToggleBtn.click();
            }
        }
        // Escape to clear search
        if (e.key === 'Escape') {
            if (searchInputDesktop) searchInputDesktop.value = '';
            if (searchInputMobile) searchInputMobile.value = '';
            filterModules('');
            document.activeElement?.blur();
        }
    });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
            }
        });
    });
});
