function alternarMenu() {
    const menu = document.getElementById("menuLateral");
    const botao = document.getElementById("botaoMenu");

    if (!menu || !botao) return;

    menu.classList.toggle("escondido");

    botao.textContent = menu.classList.contains("escondido")
        ? "❯"
        : "❮";
}

function aplicarTema(tema) {
    const temaEscuro = tema === "escuro";

    document.body.classList.toggle("tema-escuro", temaEscuro);

    const botao = document.getElementById("botaoTema");

    if (botao) {
        botao.textContent = temaEscuro
            ? "Tema claro"
            : "Tema escuro";

        botao.setAttribute("aria-pressed", String(temaEscuro));

        botao.setAttribute(
            "aria-label",
            temaEscuro ? "Ativar tema claro" : "Ativar tema escuro"
        );
    }
}

function alternarTema() {
    const temaAtual = document.body.classList.contains("tema-escuro")
        ? "escuro"
        : "claro";

    const novoTema = temaAtual === "escuro"
        ? "claro"
        : "escuro";

    localStorage.setItem("temaMacroLab", novoTema);

    aplicarTema(novoTema);
}

document.addEventListener("DOMContentLoaded", function () {

    const temaSalvo = localStorage.getItem("temaMacroLab") || "claro";

    aplicarTema(temaSalvo);

    const botao = document.getElementById("botaoTema");

    if (botao) {
        botao.addEventListener("click", alternarTema);
    }
});