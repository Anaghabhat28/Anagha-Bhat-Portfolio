/* Shared behaviour for all pages (jQuery). */
$(function () {
  var $root = $(document.documentElement);

  /* Theme: an explicit choice is remembered when storage is available. */
  try {
    var saved = localStorage.getItem("site-theme");
    if (saved === "dark" || saved === "light") { $root.attr("data-theme", saved); }
  } catch (e) {}

  function isDark() {
    var t = $root.attr("data-theme");
    if (t) { return t === "dark"; }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function syncThemeLabel() {
    $("#theme-toggle").text(isDark() ? "Light mode" : "Dark mode");
  }
  syncThemeLabel();

  $("#theme-toggle").on("click", function () {
    var next = isDark() ? "light" : "dark";
    $root.attr("data-theme", next);
    try { localStorage.setItem("site-theme", next); } catch (e) {}
    syncThemeLabel();
  });

  /* Mobile menu */
  $("#menu-toggle").on("click", function () {
    var open = $("#site-nav").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", open ? "true" : "false");
  });

  /* Footer year */
  $("#year").text(new Date().getFullYear());

  /* Resume: show one section at a time, or all of them */
  $(".filters .chip").on("click", function () {
    var type = $(this).data("filter");
    $(".filters .chip").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    $("[data-type]").each(function () {
      var show = type === "all" || $(this).data("type") === type;
      $(this).prop("hidden", !show);
    });
  });

  /* Copy buttons: fall back to selecting the text if the clipboard is refused */
  $(".copy").on("click", function () {
    var $btn = $(this);
    var text = $btn.data("copy");
    var done = function (msg) {
      $btn.text(msg);
      setTimeout(function () { $btn.text("Copy"); }, 1500);
    };
    var fallback = function () {
      var range = document.createRange();
      range.selectNodeContents($btn.prev()[0]);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      done("Selected");
    };
    try {
      navigator.clipboard.writeText(text).then(function () { done("Copied"); }, fallback);
    } catch (e) { fallback(); }
  });
});
