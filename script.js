
document.addEventListener('DOMContentLoaded', function () {

    // Мобільне меню

    const menuButton = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.navigation');

    if (menuButton && navigation) {

        menuButton.addEventListener('click', function () {

            const isOpen = navigation.classList.toggle('active');

            menuButton.setAttribute('aria-expanded', isOpen);
            menuButton.textContent = isOpen ? '✕' : '☰';

        });

        // Закриття меню після натискання на посилання

        const navigationLinks = navigation.querySelectorAll('a');

        navigationLinks.forEach(function (link) {

            link.addEventListener('click', function () {

                navigation.classList.remove('active');
                menuButton.textContent = '☰';
                menuButton.setAttribute('aria-expanded', 'false');

            });

        });

    }

    // Обробка форми заявки через API

    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {

        contactForm.addEventListener('submit', async function (event) {

            event.preventDefault();

            const userName = document.querySelector('#user-name').value;
            const userPhone = document.querySelector('#user-phone').value;
            const userMessage = document.querySelector('#user-message').value;

            const formData = {
                name: userName,
                phone: userPhone,
                message: userMessage
            };

            try {

                const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (!response.ok) {
                    throw new Error('Помилка надсилання заявки');
                }

                const result = await response.json();

                alert('Дякуємо! Заявку успішно надіслано. Номер: ' + result.id);

                contactForm.reset();

            } catch (error) {

                alert('Не вдалося надіслати заявку. Перевірте підключення до Інтернету.');

                console.error(error);

            }

        });

    }

    // Анімація появи елементів під час прокручування

    const animatedElements = document.querySelectorAll(
        '.hero-content, .hero-image, .services h2, .section-description, .service-card, .about-image, .about-content, .contacts h2, .contact-info, .contact-form'
    );

    animatedElements.forEach(function (element) {
        element.classList.add('fade-in');
    });

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    animatedElements.forEach(function (element) {
        observer.observe(element);
    });

});
