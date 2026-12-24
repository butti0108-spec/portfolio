/* サイドパネル左右切替（スペース試作から移植 2026-12-24）
   初期は右側。再読込で右側に戻る（試作どおり永続化なし）。 */
(function () {
  var body = document.body;
  if (!body) return;
  if (!body.getAttribute("data-side")) body.setAttribute("data-side", "right");

  var btn = document.getElementById("panelToggle");
  var label = document.getElementById("panelSideLabel");

  function settle() {
    body.classList.remove("switching");
    void body.offsetWidth; /* リフローでアニメーションを再生し直す */
    body.classList.add("switching");
  }

  if (btn) {
    btn.addEventListener("click", function () {
      var next = body.getAttribute("data-side") === "left" ? "right" : "left";
      body.setAttribute("data-side", next);
      if (label) label.textContent = next === "left" ? "左側" : "右側";
      btn.setAttribute("aria-pressed", next === "left" ? "true" : "false");
      settle();
    });
  }

  /* 現在地表示：開いているページの項目を .is-active にする。
     プランページ（web-*.html／app-*.html）は親の工房ページを現在地とする。 */
  var file = location.pathname.split("/").pop() || "index.html";
  if (file === "") file = "index.html";
  var target = file;
  if (/^web-.+\.html$/.test(file)) target = "web.html";
  else if (/^app-.+\.html$/.test(file)) target = "app.html";

  var links = document.querySelectorAll(".panel-nav a[data-page]");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("data-page") === target) {
      links[i].classList.add("is-active");
      links[i].setAttribute("aria-current", "page");
    }
  }
})();
