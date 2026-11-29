(function () {
  "use strict";

  /* ---------- sticky header ---------- */
  var header = document.querySelector("[data-header]");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 6);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile navigation ---------- */
  var burger = document.querySelector("[data-burger]");
  var mnav = document.querySelector("[data-mnav]");

  function closeNav() {
    if (!mnav || !burger) return;
    mnav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("is-locked");
  }

  if (burger && mnav) {
    burger.addEventListener("click", function () {
      var open = mnav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.documentElement.classList.toggle("is-locked", open);
    });
    mnav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeNav();
    });
  }

  /* ---------- opening hours (Moscow time) ---------- */
  var OPEN_DAYS = [2, 3, 4, 5, 6]; /* Tue..Sat */
  var OPEN_FROM = 10 * 60;
  var OPEN_TO = 21 * 60;

  function moscowNow() {
    var now = new Date();
    return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 3 * 3600000);
  }

  function renderStatus() {
    var msk = moscowNow();
    var day = msk.getDay();
    var minutes = msk.getHours() * 60 + msk.getMinutes();
    var isOpen = OPEN_DAYS.indexOf(day) !== -1 && minutes >= OPEN_FROM && minutes < OPEN_TO;
    var text = isOpen ? "Открыто · до 21:00" : "Закрыто · Вт–Сб 10:00–21:00";
    var nodes = document.querySelectorAll("[data-status]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute("data-open", isOpen ? "true" : "false");
      nodes[i].textContent = text;
    }
  }

  renderStatus();
  window.setInterval(renderStatus, 60000);

  /* ---------- service filter ---------- */
  var chips = [].slice.call(document.querySelectorAll("[data-filter]"));
  var rows = [].slice.call(document.querySelectorAll("[data-cat]"));

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");
      chips.forEach(function (other) {
        other.classList.toggle("is-active", other === chip);
      });
      rows.forEach(function (row) {
        var show = filter === "all" || row.getAttribute("data-cat") === filter;
        row.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- more reviews ---------- */
  var moreBtn = document.querySelector("[data-more-reviews]");
  if (moreBtn) {
    moreBtn.addEventListener("click", function () {
      var hidden = document.querySelectorAll("[data-review-more]");
      for (var i = 0; i < hidden.length; i++) {
        hidden[i].classList.remove("is-hidden");
      }
      moreBtn.parentNode.removeChild(moreBtn);
    });
  }

  /* ---------- photo lightbox ---------- */
  var box = document.querySelector("[data-lightbox-box]");
  if (box) {
    var boxImg = box.querySelector("img");

    function openShot(src, alt) {
      boxImg.setAttribute("src", src);
      boxImg.setAttribute("alt", alt || "");
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.documentElement.classList.add("is-locked");
    }

    function closeShot() {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.documentElement.classList.remove("is-locked");
      boxImg.removeAttribute("src");
      boxImg.setAttribute("alt", "");
    }

    var shots = document.querySelectorAll("[data-shot]");
    for (var i = 0; i < shots.length; i++) {
      shots[i].addEventListener("click", function () {
        var inner = this.querySelector("img");
        openShot(this.getAttribute("data-shot"), inner ? inner.alt : "");
      });
    }

    box.addEventListener("click", function (event) {
      if (event.target === box || event.target.closest("[data-close]")) closeShot();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (box.classList.contains("is-open")) closeShot();
        closeNav();
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealItems = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window && revealItems.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

    for (var j = 0; j < revealItems.length; j++) io.observe(revealItems[j]);
  } else {
    for (var k = 0; k < revealItems.length; k++) revealItems[k].classList.add("is-in");
  }

  /* ---------- footer year ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
