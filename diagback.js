(function () {
  var m = /[?&]from=(diag-(?:web|app|reserve))/.exec(location.search);
  if (!m) return;
  var labels = {
    "diag-web": "ウェブ診断に戻る",
    "diag-app": "アプリ診断に戻る",
    "diag-reserve": "予約システム診断に戻る"
  };
  function place() {
    var p = document.createElement("p");
    p.className = "diag-back";
    var a = document.createElement("a");
    a.className = "btn sub";
    a.href = m[1] + ".html";
    a.textContent = "\u2190 " + (labels[m[1]] || "診断に戻る");
    p.appendChild(a);
    var anchor = null;
    if (location.hash) {
      var el = document.querySelector(location.hash);
      if (el) {
        var sec = el.closest("section");
        if (sec && sec.parentNode) { sec.parentNode.insertBefore(p, sec.nextSibling); return; }
        anchor = el;
      }
    }
    if (anchor) {
      // 見出しの次ブロックから、次のh2かフッターの直前までがそのセクション
      var node = anchor;
      var stop = null;
      var all = document.querySelectorAll("h2, footer, .site-footer");
      for (var i = 0; i < all.length; i++) {
        if (all[i] === anchor) continue;
        if (anchor.compareDocumentPosition(all[i]) & Node.DOCUMENT_POSITION_FOLLOWING) { stop = all[i]; break; }
      }
      if (stop && stop.parentNode) { stop.parentNode.insertBefore(p, stop); return; }
    }
    var footer = document.querySelector("footer, .site-footer");
    if (footer && footer.parentNode) { footer.parentNode.insertBefore(p, footer); return; }
    document.body.appendChild(p);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", place);
  } else {
    place();
  }
})();
