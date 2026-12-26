(() => {
  const keys = ["en", "zh-Hans", "zh-Hant"]
  function apply() {
    const requested = location.hash.slice(1)
    const preferred = navigator.language || "en"
    const best = /^zh-(Hant|HK|TW|MO)/i.test(preferred) ? "zh-Hant" : /^zh/i.test(preferred) ? "zh-Hans" : "en"
    const lang = keys.includes(requested) ? requested : best
    document.documentElement.lang = lang
    document.querySelectorAll("[data-panel]").forEach(el => { el.hidden = el.dataset.panel !== lang })
    document.querySelectorAll("[data-lang]").forEach(el => { el.setAttribute("aria-pressed", String(el.dataset.lang === lang)) })
    document.querySelectorAll("nav a").forEach(el => { el.hash = lang })
    document.title = "SVNServer Studio · " + document.querySelector("[data-panel]:not([hidden]) h1").textContent
  }
  document.querySelectorAll("[data-lang]").forEach(button => button.addEventListener("click", () => {
    location.hash = button.dataset.lang
    apply()
  }))
  window.addEventListener("hashchange", apply)
  apply()
})()
