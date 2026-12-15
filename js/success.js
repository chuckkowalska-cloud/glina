/* Страница подтверждения: выводим данные записи и создаём событие для календаря */
(function () {
  "use strict";

  var data = null;
  try {
    data = JSON.parse(localStorage.getItem("glinaBooking"));
  } catch (e) {
    data = null;
  }
  if (!data) { return; } // остаются данные-пример из разметки

  function set(id, text) {
    var el = document.getElementById(id);
    if (el) { el.textContent = text; }
  }

  var when = new Date(data.date + "T" + data.time);
  set("s-name", data.name.split(" ")[0]);
  set("s-email", data.email);
  set("s-number", data.number);
  set("s-class", data.title);
  set("s-date", when.toLocaleDateString("ru-RU", { day: "numeric", month: "long", weekday: "long" }) + ", " + data.time);
  set("s-people", data.people);
  set("s-total", Number(data.total).toLocaleString("ru-RU") + " ₽");

  // файл .ics для календаря
  document.getElementById("add-calendar").addEventListener("click", function () {
    function stamp(d) {
      return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    }
    var end = new Date(when.getTime() + 2.5 * 60 * 60 * 1000);
    var ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Glina//RU", "BEGIN:VEVENT",
      "UID:" + data.number + "@glina-studio.ru",
      "DTSTAMP:" + stamp(new Date()),
      "DTSTART:" + stamp(when),
      "DTEND:" + stamp(end),
      "SUMMARY:Мастер-класс «" + data.title + "» в студии «Глина»",
      "LOCATION:Санкт-Петербург, ул. Гончарная, 12",
      "DESCRIPTION:Номер записи " + data.number,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    var link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    link.download = "glina-" + data.number + ".ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
  });
})();
