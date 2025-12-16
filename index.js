
const barra_lateral = document.getElementById("barra-lateral-id"); 
const menu = document.getElementById("menu");
const closeMenu = document.getElementById("Fechamenu");

barra_lateral.addEventListener("click", () => {
    menu.classList.add("aberto");
});

closeMenu.addEventListener("click", () => {
    menu.classList.remove("aberto");
});

const menuLinks = document.querySelectorAll(".menu-btn");
menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("aberto");
    });
});

const cta_botao = document.getElementById("cta-botao");
cta_botao.addEventListener("click", () => {
    alert("Botão clicado");
});
