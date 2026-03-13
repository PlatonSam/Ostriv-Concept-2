// Инициализация и настройка слайдера Swiper
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 30, // Расстояние между слайдами
    centeredSlides: true,
    loop: true, // Бесконечная прокрутка слайдов
    
    // Настройки автовоспроизведения
    autoplay: {
        delay: 5000, // Перелистывание каждые 4 секунды (4000 мс)
        disableOnInteraction: false, // Не останавливать при клике
    },
    
    // Точки внизу слайдера
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    
    // Стрелки по бокам
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    
    // Эффект плавного затухания вместо обычного свайпа
    effect: "fade", 
});

// Функция для отслеживания появления элементов при скролле
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Если элемент виден — добавляем класс active
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1 // Анимация начнется, когда 10% блока покажется на экране
});

// Находим все элементы с классом reveal и запускаем слежку за ними
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));