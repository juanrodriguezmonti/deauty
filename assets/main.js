var NAV_ITEMS = [
  ["services.html", "Services", "Servicios"],
  ["work.html", "Work", "Trabajo"],
  ["about.html", "About", "Nosotros"],
  ["talks.html", "Talks", "Charlas"],
  ["contact.html", "Contact", "Contacto"]
];

function applyLangDetails(lang) {
  document.querySelectorAll("[data-ph-en]").forEach(function (el) {
    el.placeholder = lang === "es" ? el.getAttribute("data-ph-es") : el.getAttribute("data-ph-en");
  });
  document.querySelectorAll("option[data-en]").forEach(function (el) {
    el.textContent = lang === "es" ? el.getAttribute("data-es") : el.getAttribute("data-en");
  });
}

function setLang(lang) {
  document.body.className = "lang-" + lang;
  document.documentElement.lang = lang;
  var btnEn = document.getElementById("btn-en");
  var btnEs = document.getElementById("btn-es");
  if (btnEn) btnEn.className = lang === "en" ? "active" : "";
  if (btnEs) btnEs.className = lang === "es" ? "active" : "";
  applyLangDetails(lang);
  try { localStorage.setItem("deauty-lang", lang); } catch (e) {}
}

(function () {
  try {
    var stored = localStorage.getItem("deauty-lang");
    if (stored === "es") setLang("es");
  } catch (e) {}
})();

var navToggle = document.getElementById("nav-toggle");
var navLinks = document.querySelector(".nav-links");
if (navToggle && navLinks) {
  navLinks.innerHTML = NAV_ITEMS.map(function (item) {
    return '<li><a href="' + item[0] + '"><span data-lang="en">' + item[1] + '</span><span data-lang="es">' + item[2] + "</span></a></li>";
  }).join("");

  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  navLinks.querySelectorAll("a").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
  });
  navToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { navLinks.classList.remove("open"); });
  });
}

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(function (element) { observer.observe(element); });

applyLangDetails(document.body.classList.contains("lang-es") ? "es" : "en");
