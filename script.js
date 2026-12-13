const assentos = document.querySelectorAll(".mapa-assentos .assento:not(.ocupado)");
const resumoAssentos = document.querySelector("#assentos-selecionados");
const quantidadeLugares = document.querySelector("#quantidade-lugares");
const botaoConfirmar = document.querySelector(".botao-confirmar");

function obterCodigoAssento(assento) {
    const fileira = assento.closest(".fileira")
        .querySelector(".identificador-fileira")
        .textContent.trim();

    return `${fileira}${assento.textContent.trim()}`;
}

function atualizarResumo() {
    const selecionados = [...assentos].filter((assento) =>
        assento.classList.contains("selecionado")
    );

    selecionados.forEach((assento) => {
        assento.setAttribute("aria-label", `Assento ${obterCodigoAssento(assento)} selecionado`);
    });

    assentos.forEach((assento) => {
        if (!assento.classList.contains("selecionado")) {
            assento.setAttribute("aria-label", `Assento ${obterCodigoAssento(assento)} disponível`);
        }
    });

    resumoAssentos.textContent = selecionados.length
        ? selecionados.map(obterCodigoAssento).join(", ")
        : "Nenhum";
    quantidadeLugares.textContent = selecionados.length;
    botaoConfirmar.disabled = selecionados.length === 0;
}

assentos.forEach((assento) => {
    assento.addEventListener("click", () => {
        assento.classList.toggle("selecionado");
        atualizarResumo();
    });
});

botaoConfirmar.addEventListener("click", () => {
    alert(`Seleção confirmada: ${resumoAssentos.textContent}`);
});

atualizarResumo();
