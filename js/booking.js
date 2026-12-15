/* Страница «Запись»: предвыбор мастер-класса, подсчёт суммы, проверка формы */
(function () {
  "use strict";

  var form = document.getElementById("booking-form");
  if (!form) { return; }

  var select = document.getElementById("class-select");
  var people = document.getElementById("people");
  var date = document.getElementById("date");
  var times = form.querySelectorAll('input[name="time"]');
  var steps = document.querySelectorAll(".booking-steps__item");

  // минимальная дата — завтра, максимальная — через 3 месяца
  function iso(d) {
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  var tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  var maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);
  date.min = iso(tomorrow);
  date.max = iso(maxDate);

  // мастер-класс из адреса: booking.html?class=first-wheel
  var params = new URLSearchParams(window.location.search);
  var preset = params.get("class");
  if (preset && GLINA_CLASSES[preset]) {
    select.value = preset;
  }

  function formatPrice(n) {
    return n.toLocaleString("ru-RU") + " ₽";
  }

  function selectedTime() {
    var t = form.querySelector('input[name="time"]:checked');
    return t ? t.value : "";
  }

  function update() {
    var c = GLINA_CLASSES[select.value];
    var n = Math.min(Math.max(parseInt(people.value, 10) || 1, 1), 6);
    // «Свидание на круге» — только для пар
    if (select.value === "date" && n % 2 !== 0) {
      n = Math.min(n + 1, 6);
    }
    people.value = n;
    document.getElementById("sum-class").textContent = c ? c.title : "не выбран";
    document.getElementById("sum-people").textContent = n;
    var dateText = "не выбраны";
    if (date.value) {
      dateText = new Date(date.value + "T00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long", weekday: "short" });
      if (selectedTime()) { dateText += ", " + selectedTime(); }
    }
    document.getElementById("sum-date").textContent = dateText;
    document.getElementById("sum-total").textContent = formatPrice(c ? c.price * n : 0);

    // подсвечиваем пройденные шаги
    var contactsOk = ["name", "phone", "email"].every(function (id) {
      return document.getElementById(id).checkValidity();
    });
    var done = [Boolean(c), Boolean(date.value && selectedTime()), contactsOk];
    steps.forEach(function (s, i) {
      s.classList.toggle("is-done", i < 3 ? done[i] : false);
    });
  }

  // кнопки «−» и «+»
  form.querySelectorAll("[data-step-btn]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var stepSize = select.value === "date" ? 2 : 1;
      people.value = (parseInt(people.value, 10) || 1) + stepSize * parseInt(btn.dataset.stepBtn, 10);
      update();
    });
  });

  form.addEventListener("input", update);
  form.addEventListener("change", update);

  // согласие из окна правил
  var rulesOk = document.getElementById("rules-ok");
  if (rulesOk) {
    rulesOk.addEventListener("click", function () {
      document.getElementById("agree").checked = true;
      update();
    });
  }

  // отправка: проверка Bootstrap и переход на страницу подтверждения
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var timeFeedback = form.querySelector(".time-feedback");
    timeFeedback.classList.toggle("is-shown", !selectedTime());
    form.classList.add("was-validated");
    if (!form.checkValidity()) {
      var firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) { firstInvalid.focus(); }
      return;
    }
    var c = GLINA_CLASSES[select.value];
    var booking = {
      number: "ГЛ-" + String(Date.now()).slice(-6),
      classId: select.value,
      title: c.title,
      date: date.value,
      time: selectedTime(),
      people: people.value,
      total: c.price * parseInt(people.value, 10),
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("email").value.trim()
    };
    localStorage.setItem("glinaBooking", JSON.stringify(booking));
    window.location.href = "success.html";
  });

  times.forEach(function (t) {
    t.addEventListener("change", function () {
      form.querySelector(".time-feedback").classList.remove("is-shown");
    });
  });

  update();
})();
