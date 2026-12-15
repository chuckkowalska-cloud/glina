/* Общий скрипт: экран загрузки, мобильное меню, появление блоков */
(function () {
  "use strict";

  // Экран загрузки: скрываем после полной загрузки страницы
  var loader = document.getElementById("loader");
  if (loader) {
    var hideLoader = function () {
      loader.classList.add("is-hidden");
    };
    if (sessionStorage.getItem("glinaVisited")) {
      // при переходах внутри сайта показываем загрузку коротко
      setTimeout(hideLoader, 300);
    } else {
      window.addEventListener("load", function () {
        setTimeout(hideLoader, 1200);
      });
      sessionStorage.setItem("glinaVisited", "1");
    }
    // страховка, если событие load задержалось
    setTimeout(hideLoader, 4000);
  }

  // Мобильное меню
  var header = document.querySelector(".header");
  var burger = document.querySelector(".burger");
  if (header && burger) {
    burger.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });
  }

  // Плавное появление блоков при прокрутке
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 0.08 + "s";
      observer.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
