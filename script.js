/* ===================================
   LOADER
=================================== */

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

if(loader){

setTimeout(() => {

loader.style.opacity = "0";

loader.style.visibility = "hidden";

}, 800);

}

});

/* ===================================
   FAQ ACCORDION
=================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

const question = item.querySelector(".faq-question");

question.addEventListener("click", () => {

faqItems.forEach(other => {

if(other !== item){

other.classList.remove("active");

}

});

item.classList.toggle("active");

});

});

/* ===================================
   PESQUISA GLOBAL
=================================== */

const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup", function(){

const filter = this.value.toLowerCase();

const tutorials = document.querySelectorAll(".tutorial-card");

tutorials.forEach(card => {

const text = card.innerText.toLowerCase();

if(text.includes(filter)){

card.style.display = "block";

}else{

card.style.display = "none";

}

});

const faqList = document.querySelectorAll(".faq-item");

faqList.forEach(item => {

const text = item.innerText.toLowerCase();

if(text.includes(filter)){

item.style.display = "block";

}else{

item.style.display = "none";

}

});

});

}

/* ===================================
   VOLTAR AO TOPO
=================================== */

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

if(!backToTop) return;

if(window.scrollY > 500){

backToTop.style.opacity = "1";
backToTop.style.visibility = "visible";

}else{

backToTop.style.opacity = "0";
backToTop.style.visibility = "hidden";

}

});

/* ===================================
   HEADER SCROLL
=================================== */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

if(!header) return;

if(window.scrollY > 80){

header.style.background = "#000";

header.style.boxShadow =
"0 10px 30px rgba(0,0,0,.4)";

}else{

header.style.background =
"rgba(0,0,0,.85)";

header.style.boxShadow = "none";

}

});

/* ===================================
   ANIMAÇÃO AO ROLAR
=================================== */

const observer = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{
threshold:0.15
}

);

const animatedElements = document.querySelectorAll(
".category-card, .tutorial-card, .step, .faq-item"
);

animatedElements.forEach(el => {

el.classList.add("hidden");

observer.observe(el);

});

/* ===================================
   MENU MOBILE
=================================== */

const mobileButton =
document.querySelector(".mobile-menu");

const nav =
document.querySelector("nav");

if(mobileButton){

mobileButton.addEventListener("click", () => {

nav.classList.toggle("mobile-open");

});

}

/* ===================================
   FECHAR MENU AO CLICAR
=================================== */

const navLinks =
document.querySelectorAll("nav a");

navLinks.forEach(link => {

link.addEventListener("click", () => {

if(nav){

nav.classList.remove("mobile-open");

}

});

});

/* ===================================
   DESTACAR RESULTADOS PESQUISA
=================================== */

function removeHighlights(){

document
.querySelectorAll(".highlight")
.forEach(el => {

el.outerHTML = el.innerText;

});

}

function highlightText(term){

if(term.length < 2) return;

document
.querySelectorAll(
".tutorial-card h3, .tutorial-card p, .faq-question"
)
.forEach(element => {

const text = element.innerHTML;

const regex =
new RegExp(`(${term})`, "gi");

element.innerHTML =
text.replace(
regex,
'<span class="highlight">$1</span>'
);

});

}

if(searchInput){

searchInput.addEventListener("input", () => {

removeHighlights();

const value =
searchInput.value.trim();

highlightText(value);

});

}

/* ===================================
   CONTADOR DE TUTORIAIS
=================================== */

const tutorialCards =
document.querySelectorAll(".tutorial-card");

const tutorialCount =
tutorialCards.length;

console.log(
`Tutoriais carregados: ${tutorialCount}`
);

/* ===================================
   EFEITO PARALLAX HERO
=================================== */

const hero =
document.querySelector(".hero");

window.addEventListener("scroll", () => {

if(!hero) return;

const scroll =
window.pageYOffset;

hero.style.backgroundPositionY =
scroll * 0.4 + "px";

});

/* ===================================
   TOOLTIPS FUTUROS
=================================== */

document.querySelectorAll("[data-tooltip]")
.forEach(item => {

item.addEventListener("mouseenter", () => {

const tooltip =
document.createElement("div");

tooltip.className =
"custom-tooltip";

tooltip.innerText =
item.dataset.tooltip;

document.body.appendChild(tooltip);

const rect =
item.getBoundingClientRect();

tooltip.style.left =
rect.left + "px";

tooltip.style.top =
(rect.top - 40) + "px";

item._tooltip = tooltip;

});

item.addEventListener("mouseleave", () => {

if(item._tooltip){

item._tooltip.remove();

}

});

});

/* ===================================
   PRELOAD DE IMAGENS
=================================== */

const images = [

"imagens/desbloquear-beneficio.jpg",
"imagens/govbr.jpg",
"imagens/hiscre.jpg",
"imagens/zoom.jpg",
"imagens/camera.jpg",
"imagens/microfone.jpg"

];

images.forEach(src => {

const img = new Image();

img.src = src;

});

/* ===================================
   ANO AUTOMÁTICO NO FOOTER
=================================== */

const footerBottom =
document.querySelector(".footer-bottom");

if(footerBottom){

footerBottom.innerHTML =
`© ${new Date().getFullYear()} Credibilita - Todos os direitos reservados.`;

}

/* ===================================
   FINAL
=================================== */

console.log(
"Central de Ajuda Credibilita carregada com sucesso."
);