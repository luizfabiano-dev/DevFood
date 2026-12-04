const carrinho = JSON.parse(
    localStorage.getItem("carrinho")
) || [];

const listaProdutos = [
  // SALGADOS
  {
    id: 1,
    nome: "Salgadinho de festa",
    descricao: "Salgadinhos variados, perfeitos para compartilhar.",
    preco: 6,
    imagem: "images/imgdevfood/comprar-salgados-tradicionais-para-festa-infantil.jpg",
    categoria: "Salgados"
  },
  {
    id: 2,
    nome: "Salgado de forno",
    descricao: "Salgado assado, preparado com massa macia e recheio saboroso.",
    preco: 3.5,
    imagem: "images/imgdevfood/images.jpeg",
    categoria: "Salgados"
  },
  {
    id: 3,
    nome: "Salgado frito",
    descricao: "Salgado frito, crocante e cheio de sabor.",
    preco: 3,
    imagem: "images/imgdevfood/salgado.jpeg",
    categoria: "Salgados"
  },
  {
    id: 4,
    nome: "Empada",
    descricao: "Empada com massa delicada e recheio saboroso.",
    preco: 5,
    imagem: "images/imgdevfood/empada-.jpg",
    categoria: "Salgados"
  },
  {
    id: 5,
    nome: "Mini pizza",
    descricao: "Mini pizza preparada com massa e recheio saboroso.",
    preco: 7,
    imagem: "images/imgdevfood/MINI-PIZZA.jpeg",
    categoria: "Salgados"
  },

  // BEBIDAS
  {
    id: 6,
    nome: "Suco",
    descricao: "Suco refrescante disponível nos sabores maracujá, goiaba, acerola e abacaxi.",
    preco: 3,
    imagem: "images/imgdevfood/suco.jpg",
    categoria: "Bebidas"
  },
  {
    id: 7,
    nome: "Refrigerante",
    descricao: "Refrigerante gelado para acompanhar seu lanche.",
    preco: 5,
    imagem: "images/imgdevfood/D_NQ_NP_780306-MLB108185854987_032026-O-refrigerante-lata-coca-cola-310ml-varios-sabores-fardo-com-6.webp",
    categoria: "Bebidas"
  },

  // DOCES
  {
    id: 8,
    nome: "Bolo de pote",
    descricao: "Bolo de pote com camadas de massa e recheio.",
    preco: 6,
    imagem: "images/imgdevfood/bolo-pote.jpeg",
    categoria: "Doces"
  },
  {
    id: 10,
    nome: "Brownie",
    descricao: "Brownie de chocolate, com textura macia e sabor intenso.",
    preco: 5,
    imagem: "images/imgdevfood/Brownie.jpeg",
    categoria: "Doces"
  },
  {
    id: 12,
    nome: "Pudim",
    descricao: "Pudim cremoso, uma sobremesa clássica e deliciosa.",
    preco: 4,
    imagem: "images/imgdevfood/Pudim-No-Pote-De-Leite-06-12-1.jpeg",
    categoria: "Doces"
  }
];


//produtos dos cards


function mostrarProdutos() {
  const container = document.querySelector("#lista-produtos");

  container.innerHTML = listaProdutos.map((produto) => {
    return `
      <div class="produto1" data-id="${produto.id}" data-preco="${produto.preco}" data-categoria="${produto.categoria}">
        <img src="${produto.imagem}" alt="${produto.nome}">

        <div class="detalhes">
          <div class="informacao">
            <h1>${produto.nome}</h1>
            <p>${produto.descricao}</p>
          </div>

          <div class="preco">
            <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
          </div>

          <div class="controles-produto">
            <div class="quantidade">
              <button type="button" class="menos">-</button>
              <span class="valor-quantidade">0</span>
              <button type="button" class="mais">+</button>
            </div>

            <button class="adicionar">Adicionar ao carrinho</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

mostrarProdutos();




const botoes = document.querySelectorAll(".cardbase button");
const campoPesquisa = document.querySelector("#pesquisa-produtos");
let categoriaSelecionada = "Todos";

//pesquisa
function atualizarProdutos() {
  const termoPesquisa = campoPesquisa.value.trim().toLowerCase();

  const produtosCardapio = document.querySelectorAll(
    "#lista-produtos .produto1"
  );

  produtosCardapio.forEach((produto) => {
    const categoriaProduto = produto.dataset.categoria;

    const nomeProduto = produto
      .querySelector(".informacao h1")
      .textContent.toLowerCase();

    const descricaoProduto = produto
      .querySelector(".informacao p")
      .textContent.toLowerCase();

    const correspondeCategoria =
      categoriaSelecionada === "Todos" ||
      categoriaProduto === categoriaSelecionada;

    const correspondePesquisa =
      nomeProduto.includes(termoPesquisa) ||
      descricaoProduto.includes(termoPesquisa);

    produto.style.display =
      correspondeCategoria && correspondePesquisa ? "" : "none";
  });
}

//botao


botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoes.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");

    categoriaSelecionada = botao.textContent.trim();

    atualizarProdutos();
  });
});

campoPesquisa.addEventListener("input", atualizarProdutos);



//quantidade(und)

const quantidades = document.querySelectorAll(".quantidade");

quantidades.forEach((quantidade) => {
    const botaoMenos = quantidade.querySelector(".menos");
    const botaoMais = quantidade.querySelector(".mais");
    const valorQuantidade = quantidade.querySelector(".valor-quantidade");

    botaoMais.addEventListener("click", () => {
        let valorAtual = Number(valorQuantidade.textContent);

        valorAtual++;

        valorQuantidade.textContent = valorAtual;
    });

    botaoMenos.addEventListener("click", () => {
        let valorAtual = Number(valorQuantidade.textContent);

        if (valorAtual > 0) {
            valorAtual--;
        }

        valorQuantidade.textContent = valorAtual;
    });
});


//console

const produtos = document.querySelectorAll(".produto1");

produtos.forEach((produto) => {
  const id = Number(produto.dataset.id);
  const preco = Number(produto.dataset.preco);
  const nome = produto.querySelector(".informacao h1").textContent;

  console.log({
    id: id,
    nome: nome,
    preco: preco
  });
});



//total

function calcularTotal() {
  console.log("----- RESUMO DO PEDIDO -----");

  carrinho.forEach((item) => {
    const subtotal = item.preco * item.quantidade;

    console.log(
      `${item.nome}: ${item.quantidade} x R$ ${item.preco.toFixed(2)} = R$ ${subtotal.toFixed(2)}`
    );
  });

  const total = carrinho.reduce((acumulador, item) => {
    return acumulador + item.preco * item.quantidade;
  }, 0);

  console.log("----------------------------");
  console.log("Total do pedido: R$", total.toFixed(2));
}

//card carrinho


produtos.forEach((produto) => {
  const botaoAdicionar = produto.querySelector(".adicionar");
  const valorQuantidade = produto.querySelector(".valor-quantidade");

  botaoAdicionar.addEventListener("click", () => {
    const id = Number(produto.dataset.id);
    const nome = produto.querySelector(".informacao h1").textContent;
    const descricao = produto.querySelector(".informacao p").textContent;
    console.log(descricao);
    const preco = Number(produto.dataset.preco);
    const imagem = produto.querySelector("img").getAttribute("src");
    
    let quantidade = Number(valorQuantidade.textContent);

    if (quantidade === 0) {
      quantidade = 1;
      valorQuantidade.textContent = quantidade;
    }

    const itemExistente = carrinho.find((produtoCarrinho) => {
      return produtoCarrinho.id === id;
    });

    if (itemExistente) {
      itemExistente.quantidade += quantidade;
      itemExistente.imagem = imagem;
      itemExistente.descricao = descricao;
    } else {
      carrinho.push({
        id: id,
        nome: nome,
        preco: preco,
        quantidade: quantidade,
        imagem: imagem,
        descricao: descricao
      });
    }

    localStorage.setItem(
        "carrinho",
        JSON.stringify(carrinho)
    );

    console.log(carrinho);
    calcularTotal();
    valorQuantidade.textContent = 0;
  });
});
