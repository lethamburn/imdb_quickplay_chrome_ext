(() => {
  if (document.getElementById("playimdb-btn")) return;

  const btn = document.createElement("a");
  btn.id = "playimdb-btn";
  btn.href = window.location.href.replace("https://www.imdb.com", "https://www.playimdb.com");
  btn.target = "_blank";
  btn.rel = "noopener noreferrer";
  btn.innerHTML = `
    <span class="playimdb-icon">▶</span>
    <span class="playimdb-text">Ver en PlayIMDB</span>
  `;

  document.body.appendChild(btn);

  let lastHref = window.location.href;
  const observer = new MutationObserver(() => {
    if (window.location.href === lastHref) return;
    lastHref = window.location.href;

    const el = document.getElementById("playimdb-btn");
    if (!el) return;

    if (window.location.pathname.includes("/title/")) {
      el.href = window.location.href.replace("https://www.imdb.com", "https://www.playimdb.com");
      el.style.display = "flex";
    } else {
      el.style.display = "none";
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();
