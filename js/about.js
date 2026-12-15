/* Страница «О студии»: счётчики и лайтбокс галереи */
(function () {
  "use strict";

  // ----- Анимированные счётчики -----
  var counters = document.querySelectorAll("[data-count]");
  function animate(el) {
    var target = parseInt(el.dataset.count, 10);
    var start = null;
    function tick(ts) {
      if (!start) { start = ts; }
      var p = Math.min((ts - start) / 1400, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("ru-RU");
      if (p < 1) { requestAnimationFrame(tick); }
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { io.observe(c); });
  }

  // ----- Лайтбокс -----
  var box = document.getElementById("lightbox");
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery__item"));
  if (!box || !items.length) { return; }
  var img = box.querySelector(".lightbox__img");
  var caption = box.querySelector(".lightbox__caption");
  var current = 0;

  function show(i) {
    current = (i + items.length) % items.length;
    img.src = items[current].dataset.full;
    img.alt = items[current].dataset.caption;
    caption.textContent = items[current].dataset.caption + " · " + (current + 1) + " из " + items.length;
  }
  function open(i) {
    show(i);
    box.hidden = false;
    requestAnimationFrame(function () { box.classList.add("is-open"); });
    document.body.classList.add("no-scroll");
    box.querySelector(".modal-g__close").focus();
  }
  function close() {
    box.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(function () { box.hidden = true; }, 350);
    items[current].focus();
  }

  items.forEach(function (item, i) {
    item.addEventListener("click", function () { open(i); });
  });
  box.querySelector(".modal-g__close").addEventListener("click", close);
  box.querySelectorAll(".lightbox__arrow").forEach(function (b) {
    b.addEventListener("click", function () { show(current + parseInt(b.dataset.dir, 10)); });
  });
  box.addEventListener("click", function (e) { if (e.target === box) { close(); } });
  document.addEventListener("keydown", function (e) {
    if (!box.classList.contains("is-open")) { return; }
    if (e.key === "Escape") { close(); }
    if (e.key === "ArrowRight") { show(current + 1); }
    if (e.key === "ArrowLeft") { show(current - 1); }
  });
})();
