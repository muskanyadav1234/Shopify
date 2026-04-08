/**
 * Embeddable chat widget loader.
 *
 * Add to any HTML page:
 *   <script src="https://YOUR_DOMAIN/embed.js" async></script>
 *
 * Optional attributes on the script tag:
 *   data-base     — Origin of your Next app (default: inferred from script URL)
 *   data-width    — iframe width (default: 420px)
 *   data-height   — iframe max height (default: min(640px, 100vh))
 *
 * Example:
 *   <script src="https://example.com/embed.js" data-base="https://example.com" async></script>
 */
(function () {
  var script = document.currentScript;
  if (!script || !script.parentNode) {
    var scripts = document.getElementsByTagName("script");
    script = scripts[scripts.length - 1];
  }

  var base =
    (script && script.getAttribute("data-base")) ||
    (script && script.src.replace(/\/embed\.js(\?.*)?$/i, ""));

  if (!base) {
    console.error("[chat-widget] Could not resolve base URL. Set data-base on the script tag.");
    return;
  }

  var width = (script && script.getAttribute("data-width")) || "min(420px, 100vw)";
  var height = (script && script.getAttribute("data-height")) || "min(640px, 100vh)";

  var iframe = document.createElement("iframe");
  iframe.setAttribute("title", "Chat assistant");
  iframe.setAttribute("src", base.replace(/\/$/, "") + "/widget");
  iframe.setAttribute(
    "style",
    [
      "position:fixed",
      "border:none",
      "bottom:0",
      "right:0",
      "width:" + width,
      "height:" + height,
      "max-height:100vh",
      "z-index:2147483647",
      "background:transparent",
    ].join(";"),
  );
  iframe.setAttribute("allow", "clipboard-write");

  function inject() {
    document.body.appendChild(iframe);
  }

  if (document.body) {
    inject();
  } else {
    document.addEventListener("DOMContentLoaded", inject);
  }
})();
