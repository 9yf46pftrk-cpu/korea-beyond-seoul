// Category filter for the home page guide cards.
(function () {
  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".card[data-category]");
  var empty = document.querySelector(".empty-note");
  if (!buttons.length || !cards.length) return;

  function applyFilter(category) {
    var visible = 0;
    cards.forEach(function (card) {
      var show = category === "all" || card.getAttribute("data-category") === category;
      card.hidden = !show;
      if (show) visible += 1;
    });
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-filter") === category));
    });
    if (empty) empty.classList.toggle("show", visible === 0);
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-filter"));
    });
  });
})();
