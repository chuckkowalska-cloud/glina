/* Страница «Мастер-классы»: фильтр карточек и всплывающее окно */
(function () {
  "use strict";

  // ----- Фильтр -----
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".card");
  var empty = document.querySelector(".catalog__empty");

  function applyFilter(name) {
    var shown = 0;
    filters.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.filter === name);
    });
    cards.forEach(function (card) {
      var match = name === "all" || card.dataset.category.split(" ").indexOf(name) !== -1;
      card.classList.toggle("is-hidden", !match);
      if (match) { shown += 1; card.classList.add("is-visible"); }
    });
    if (empty) { empty.hidden = shown > 0; }
  }

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () { applyFilter(btn.dataset.filter); });
  });

  // переход с главной: classes.html#wheel, #hand, #glaze
  var hash = window.location.hash.replace("#", "");
  if (hash && document.querySelector('.filter[data-filter="' + hash + '"]')) {
    applyFilter(hash);
  }

  // ----- Pop-up -----
  var modal = document.getElementById("class-modal");
  if (!modal || typeof GLINA_CLASSES === "undefined") { return; }
  var lastFocus = null;

  function formatPrice(n) {
    return n.toLocaleString("ru-RU") + " ₽";
  }

  function openModal(id) {
    var c = GLINA_CLASSES[id];
    if (!c) { return; }
    var img = modal.querySelector(".modal-class__img");
    img.src = c.img;
    img.alt = c.title;
    document.getElementById("modal-tag").textContent = c.tag;
    document.getElementById("modal-title").textContent = c.title;
    document.getElementById("modal-text").textContent = c.text;
    document.getElementById("modal-duration").textContent = c.duration;
    document.getElementById("modal-group").textContent = c.group;
    document.getElementById("modal-price").textContent = formatPrice(c.price) + (id === "course" ? "" : " / чел.");
    var list = document.getElementById("modal-includes");
    list.innerHTML = "";
    c.includes.forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    document.getElementById("modal-book").href = "booking.html?class=" + id;

    lastFocus = document.activeElement;
    modal.hidden = false;
    // даём браузеру отрисовать окно, затем запускаем анимацию
    requestAnimationFrame(function () {
      modal.classList.add("is-open");
    });
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal-g__close").focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(function () { modal.hidden = true; }, 350);
    if (lastFocus) { lastFocus.focus(); }
  }

  document.querySelectorAll("[data-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn.dataset.open); });
  });
  modal.querySelector(".modal-g__close").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) {
    if (e.target === modal) { closeModal(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) { closeModal(); }
  });
})();
