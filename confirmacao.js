
const carrinho = JSON.parse(
    localStorage.getItem("carrinho")
) || [];

const listaProdutos = document.getElementById("lista-produtos");
const valorTotal = document.getElementById("valor-total");
const codigoPedido = document.getElementById("codigo-pedido");


// Gerar e exibir o código do pedido
const codigo = "DF" + Date.now().toString().slice(-6);

codigoPedido.textContent = codigo;


// Criar os produtos na página
carrinho.forEach((item) => {
    const produto = document.createElement("div");

    produto.classList.add("produto");

    produto.innerHTML = `
        <img
            class="imagem-produto"
            src="${item.imagem}"
            alt="${item.nome}"
        >

        <div class="detalhes">
            <h3>${item.nome}</h3>
            <p>${item.descricao || ""}</p>

            <div class="informacoes-produto">
                <span class="quantidade-produto">
                    Quantidade: ${item.quantidade}
                </span>

                <span class="preco-produto">
                    ${(item.preco * item.quantidade).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </span>
            </div>
        </div>
    `;

    listaProdutos.appendChild(produto);
});


// ANIMAÇÃO DOS PRODUTOS AO ROLAR A PÁGINA
const produtos = document.querySelectorAll(".produto");

if ("IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas, observador) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
                observador.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0
    });

    produtos.forEach((produto) => {
        observador.observe(produto);
    });
} else {
    // Alternativa para navegadores sem suporte
    produtos.forEach((produto) => {
        produto.classList.add("visivel");
    });
}


// Calcular o total do pedido
function calcularTotal() {
    let total = 0;

    carrinho.forEach((item) => {
        total += item.preco * item.quantidade;
    });

    valorTotal.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

calcularTotal();


// Finalizar pedido
const botaoFinalizar = document.getElementById("finalizar-pedido");

botaoFinalizar.addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Seu pedido está vazio!");
        return;
    }

    window.location.href = "agradecimento.html";
});
