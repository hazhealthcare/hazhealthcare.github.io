document.addEventListener('DOMContentLoaded', function () {
    const navToggler = document.querySelector('.navbar-toggler');
    const navCollapse = document.getElementById('navbarCollapse');

    if (navToggler && navCollapse) {
        navToggler.addEventListener('click', function () {
            const shouldOpen = !navCollapse.classList.contains('show');
            navCollapse.classList.toggle('show', shouldOpen);
            navToggler.setAttribute('aria-expanded', String(shouldOpen));
        });
    }

    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);

            if (navToggler && navCollapse && window.innerWidth < 768) {
                navCollapse.classList.remove('show');
                navToggler.setAttribute('aria-expanded', 'false');
            }

            if (!targetId || targetId === '#' || !target) {
                return;
            }

            event.preventDefault();
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - 30,
                behavior: 'smooth'
            });
        });
    });

    const typedTarget = document.querySelector('.header h2');
    const typedText = document.querySelector('.header .typed-text');

    if (typedTarget && typedText) {
        const phrases = typedText.textContent.split(',').map(function (item) {
            return item.trim();
        });

        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;

        const typeLoop = function () {
            const currentPhrase = phrases[phraseIndex] || '';

            if (!deleting) {
                charIndex++;
                typedTarget.textContent = currentPhrase.slice(0, charIndex);

                if (charIndex >= currentPhrase.length) {
                    deleting = true;
                    setTimeout(typeLoop, 1000);
                    return;
                }
            } else {
                charIndex--;
                typedTarget.textContent = currentPhrase.slice(0, charIndex);

                if (charIndex <= 0) {
                    deleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                }
            }

            const speed = deleting ? 45 : 110;
            setTimeout(typeLoop, speed);
        };

        typeLoop();
    }

    const servicePanels = document.querySelectorAll('.service-panel');
    const filterButtons = document.querySelectorAll('#portfolio-flters li');

    function initServiceTables() {
        if (!window.jQuery || !jQuery.fn.DataTable) {
            return;
        }

        jQuery('.service-table').each(function () {
            const $table = jQuery(this);
            if ($table.hasClass('dataTable')) {
                $table.DataTable().destroy();
            }
        });

        jQuery('.service-table').DataTable({
            paging: false,
            searching: false,
            info: false,
            ordering: true,
            order: [[0, 'asc']],
            autoWidth: false,
            responsive: true,
            columnDefs: [{
                targets: 1,
                type: 'num',
                render: function (data, type) {
                    const value = String(data || '').replace(/Rp|rb|\s+/gi, '').replace(/,/g, '');
                    const match = value.match(/\d+(?:\.\d+)?/g);
                    const numericValue = match ? Number(match[0]) : 0;

                    if (type === 'sort' || type === 'type') {
                        return numericValue;
                    }

                    return data;
                }
            }]
        });
    }

    function showServicePanel(targetSelector) {
        const targetClass = targetSelector.replace('.', '');

        servicePanels.forEach(function (panel) {
            if (panel.classList.contains('active')) {
                panel.style.animation = 'serviceFadeOut 0.28s ease forwards';
            }
        });

        setTimeout(function () {
            servicePanels.forEach(function (panel) {
                const isVisible = panel.classList.contains(targetClass);
                panel.classList.toggle('active', isVisible);
                panel.style.display = isVisible ? 'block' : 'none';
                panel.style.animation = isVisible ? 'serviceFadeIn 0.28s ease' : 'none';
                panel.style.opacity = isVisible ? '1' : '0';
                panel.style.transform = isVisible ? 'translateY(0)' : 'translateY(8px)';
            });

            initServiceTables();
        }, 140);
    }

    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            filterButtons.forEach(function (item) {
                item.classList.remove('filter-active');
            });

            button.classList.add('filter-active');
            showServicePanel(button.dataset.target);
        });
    });

    const activeButton = document.querySelector('#portfolio-flters li.filter-active');
    if (activeButton) {
        activeButton.click();
    }

    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
