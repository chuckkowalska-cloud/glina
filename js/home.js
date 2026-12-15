/* Главная: слайдер работ учеников на готовой библиотеке Swiper */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  if (typeof Swiper === "undefined") { return; }
  new Swiper(".works__slider", {
    slidesPerView: "auto",
    spaceBetween: 20,
    grabCursor: true,
    loop: true,
    speed: 700,
    centeredSlides: false,
    autoplay: { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true },
    navigation: { nextEl: ".works__next", prevEl: ".works__prev" },
    pagination: { el: ".works__pagination", clickable: true },
    keyboard: { enabled: true },
    a11y: {
      prevSlideMessage: "Предыдущая работа",
      nextSlideMessage: "Следующая работа",
      paginationBulletMessage: "Перейти к работе {{index}}"
    }
  });
});
