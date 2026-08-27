// ============================================================
// 1. BOTÕES DE CURTIR E JOINHA COM LIMITE DE 1 CLIQUE
// ============================================================

// Seleciona todos os botões dentro da classe .botoes
const botoes = document.querySelectorAll(".botoes button");

// Para cada botão, adicionamos a lógica de curtir/descurtir
botoes.forEach(function (botao) {
    let curtiu = false; // Controla se o botão já foi clicado

    // Adiciona o evento de clique
    botao.addEventListener("click", function () {
        // Encontra o <span> dentro do botão (onde fica o número)
        const span = botao.querySelector("span");
        let valor = parseInt(span.textContent);

        if (curtiu === false) {
            // Primeiro clique: aumenta o número
            span.textContent = valor + 1;
            curtiu = true;
        } else {
            // Segundo clique: diminui o número (descurtir)
            span.textContent = valor - 1;
            curtiu = false;
        }
    });
});

// ============================================================
// 2. MODO ESCURO COM BOTÃO INTERATIVO E PERSISTÊNCIA
// ============================================================

// Seleciona o botão de tema escuro
const btnTemaEscuro = document.querySelector(".btn-tema-escuro");

// Verifica se o usuário já tinha ativado o modo escuro antes
const modoAtual = localStorage.getItem("darkMode");

if (modoAtual === "ativado") {
    document.body.classList.add("tema-escuro");
    btnTemaEscuro.textContent = "☀️";
}

// Função que alterna o tema
function mudaTema() {
    const corpoPagina = document.body;

    if (corpoPagina.classList.contains("tema-escuro")) {
        corpoPagina.classList.remove("tema-escuro");
        btnTemaEscuro.textContent = "🌙";
        localStorage.setItem("darkMode", "desativado");
    } else {
        corpoPagina.classList.add("tema-escuro");
        btnTemaEscuro.textContent = "☀️";
        localStorage.setItem("darkMode", "ativado");
    }
}

// Adiciona o evento de clique ao botão
btnTemaEscuro.addEventListener("click", mudaTema);

// ============================================================
// 3. ANIMAÇÃO DE ENTRADA DOS CARDS
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
    const articles = document.querySelectorAll("article");

    articles.forEach(function (article, index) {
        article.style.opacity = "0";
        article.style.transform = "translateY(30px)";

        setTimeout(function () {
            article.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            article.style.opacity = "1";
            article.style.transform = "translateY(0)";
        }, 100 * (index + 1));
    });
});

// Mensagem no console
console.log("🚀 Meu Blog Tech carregado com sucesso!");
console.log("📚 Clique nas fontes para saber mais sobre cada assunto!");
console.log("💡 Cada botão só pode ser clicado uma vez para curtir/descurtir.");
console.log("🌙 Clique no botão da lua/sol para alternar entre claro e escuro!");
console.log("✨ Transições suaves e sombras aplicadas para um visual profissional!");