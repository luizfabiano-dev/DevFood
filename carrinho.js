const carrinho = JSON.parse(
    localStorage.getItem("carrinho")
) || [];

console.log(carrinho);

carrinho.forEach((item) => {
    console.log(item.nome, item.descricao);
});

const listaProdutos = document.getElementById("lista-produtos");
console.log(listaProdutos);

// Calcular subtotal e total
function calcularTotais() {
    let subtotal = 0;

    carrinho.forEach((item) => {
        subtotal += item.preco * item.quantidade;
    });

    document.getElementById("valor-subtotal").textContent =
        subtotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

    document.getElementById("valor-total").textContent =
        subtotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

// Criar os produtos na página
carrinho.forEach((item) => {
    const produto = document.createElement("div");
    produto.classList.add("produto1");

    produto.innerHTML = `
        <button type="button" class="remover-produto" aria-label="Remover ${item.nome}">
        <i class="bi bi-x-lg" aria-hidden="true"></i>
        </button>

        <img src="${item.imagem}" alt="${item.nome}">

        <div class="detalhes">
            <div class="informacao">
                <h1>${item.nome}</h1>
                <p>${item.descricao || ""}</p>
            </div>

            <div class="rodape">
                <div class="preco">
                    <p>R$ ${item.preco.toFixed(2)}</p>
                </div>

                <div class="quantidade">
                    <button type="button" class="menos">-</button>
                    <span class="valor-quantidade">${item.quantidade}</span>
                    <button type="button" class="mais">+</button>
                </div>
            </div>
        </div>
    `;

    // Encontrar os elementos do produto

    const botaoRemover = produto.querySelector(".remover-produto");

    botaoRemover.addEventListener("click", () => {
        const indice = carrinho.findIndex((produtoCarrinho) => {
            return produtoCarrinho.id === item.id;
        });

        if (indice !== -1) {
            carrinho.splice(indice, 1);
        }

        produto.remove();

        localStorage.setItem("carrinho", JSON.stringify(carrinho));

        calcularTotais();
    });

    const botaoMenos = produto.querySelector(".menos");
    const botaoMais = produto.querySelector(".mais");
    const valorQuantidade = produto.querySelector(".valor-quantidade");

    // Botão +
    botaoMais.addEventListener("click", () => {
        item.quantidade++;

        valorQuantidade.textContent = item.quantidade;

        localStorage.setItem("carrinho", JSON.stringify(carrinho));

        calcularTotais();
    });

    // Botão -

    botaoMenos.addEventListener("click", () => {
        item.quantidade--;

        if (item.quantidade <= 0) {
            const indice = carrinho.findIndex((produtoCarrinho) => {
                return produtoCarrinho.id === item.id;
            });

            if (indice !== -1) {
                carrinho.splice(indice, 1);
            }
            
            produto.remove();
        } else {
            valorQuantidade.textContent = item.quantidade;
        }

        localStorage.setItem("carrinho", JSON.stringify(carrinho));

        calcularTotais();
    });


    listaProdutos.appendChild(produto);
});

// Calcular os valores assim que a página abrir
calcularTotais();


//Apagar o carrinho de pobre

const botaoApagarCarrinho = document.querySelector(".apagarCar");

botaoApagarCarrinho.addEventListener("click", () => {
    // Esvaziar o array do carrinho
    carrinho.length = 0;

    // Atualizar o localStorage
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    // Remover todos os produtos da tela
    listaProdutos.innerHTML = "";

    // Atualizar subtotal e total
    calcularTotais();
});

// Botão de finalizar pedido
const botaoFinalizar = document.getElementById("finalizar-pedido");

botaoFinalizar.addEventListener("click", () => {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio! Adicione produtos antes de fazer o pedido.");
        return;
    }

    window.location.href = "confirmacao.html";

});

