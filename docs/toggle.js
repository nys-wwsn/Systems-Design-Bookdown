document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("div.toggle").forEach(function (block) {
    var btn = document.createElement("button");
    btn.textContent = "Show answer";
    btn.className = "toggle-btn";
    block.style.display = "none";
    btn.addEventListener("click", function () {
      var hidden = block.style.display === "none";
      block.style.display = hidden ? "block" : "none";
      btn.textContent = hidden ? "Hide answer" : "Show answer";
    });
    block.parentNode.insertBefore(btn, block);
  });
});