

let carrinho = [];



const whatsappRestaurante = "5514999999999";




function adicionarCarrinho(nome, preco) {

    const itemExistente = carrinho.find(
        item => item.nome === nome
    );


    if (itemExistente) {

        itemExistente.quantidade++;

    } else {

        carrinho.push({

            nome: nome,

            preco: preco,

            quantidade: 1

        });

    }


    atualizarCarrinho();

    abrirCarrinho();

}




function alterarQuantidade(nome, valor) {

    const item = carrinho.find(
        item => item.nome === nome
    );


    if (!item) return;


    item.quantidade += valor;


    if (item.quantidade <= 0) {

        carrinho =
            carrinho.filter(
                item => item.nome !== nome
            );

    }


    atualizarCarrinho();

}




function removerItem(nome) {

    carrinho =
        carrinho.filter(
            item => item.nome !== nome
        );


    atualizarCarrinho();

}




function atualizarCarrinho() {

    const container =
        document.getElementById("cart-items");

    const contador =
        document.getElementById("cart-count");

    const totalElemento =
        document.getElementById("cart-total");


    const quantidadeTotal =
        carrinho.reduce(
            (total, item) =>
                total + item.quantidade,
            0
        );


    contador.textContent =
        quantidadeTotal;


    if (carrinho.length === 0) {

        container.innerHTML = `

            <div class="empty-cart">

                <span>🛒</span>

                <p>
                    Seu carrinho está vazio.
                </p>

                <small>
                    Adicione seus pratos favoritos.
                </small>

            </div>

        `;

        totalElemento.textContent =
            "R$ 0,00";

        return;
    }


    container.innerHTML = "";


    carrinho.forEach(item => {

        const subtotal =
            item.preco *
            item.quantidade;


        const elemento =
            document.createElement("div");


        elemento.className =
            "cart-item";


        elemento.innerHTML = `

            <div>

                <div class="cart-item-name">
                    ${item.nome}
                </div>

                <div class="cart-item-price">

                    ${formatarPreco(item.preco)}

                    ×

                    ${item.quantidade}

                    <br>

                    Subtotal:
                    ${formatarPreco(subtotal)}

                </div>

                <button
                    class="remove-item"
                    onclick="removerItem('${item.nome}')">

                    REMOVER

                </button>

            </div>


            <div class="cart-controls">

                <button
                    onclick="alterarQuantidade(
                        '${item.nome}',
                        -1
                    )">

                    −

                </button>


                <span>
                    ${item.quantidade}
                </span>


                <button
                    onclick="alterarQuantidade(
                        '${item.nome}',
                        1
                    )">

                    +

                </button>

            </div>

        `;


        container.appendChild(elemento);

    });


    const total =
        carrinho.reduce(
            (soma, item) =>
                soma +
                item.preco *
                item.quantidade,
            0
        );


    totalElemento.textContent =
        formatarPreco(total);

}



function formatarPreco(valor) {

    return valor.toLocaleString(
        "pt-BR",
        {
            style: "currency",
            currency: "BRL"
        }
    );

}




function abrirCarrinho() {

    const overlay =
        document.getElementById(
            "cart-overlay"
        );


    overlay.classList.add("open");


    document.body.style.overflow =
        "hidden";

}




function fecharCarrinho(event) {

    if (
        event &&
        event.target !== event.currentTarget
    ) {
        return;
    }


    const overlay =
        document.getElementById(
            "cart-overlay"
        );


    overlay.classList.remove("open");


    document.body.style.overflow =
        "";

}




function fazerPedido() {

    if (carrinho.length === 0) {

        alert(
            "Adicione pelo menos um item ao carrinho."
        );

        return;
    }


    
    const itens =
        carrinho.map(item => {

            return `${item.quantidade}x ${item.nome}`;

        });


    const mensagem =
        "pedido:" +
        itens.join(" - ");


    const url =
        `https://wa.me/${whatsappRestaurante}?text=${encodeURIComponent(mensagem)}`;


    window.open(
        url,
        "_blank"
    );

}



function mostrarCategoria(
    categoria,
    botao
) {

  

    const categorias =
        document.querySelectorAll(
            ".menu-category"
        );


    categorias.forEach(
        categoriaElemento => {

            categoriaElemento
                .classList
                .remove(
                    "active-category"
                );

        }
    );



    const botoes =
        document.querySelectorAll(
            ".category-button"
        );


    botoes.forEach(
        botaoElemento => {

            botaoElemento
                .classList
                .remove(
                    "active"
                );

        }
    );


    const selecionada =
        document.getElementById(
            categoria
        );


    if (selecionada) {

        selecionada.classList.add(
            "active-category"
        );

    }


    botao.classList.add(
        "active"
    );

}



document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            fecharCarrinho();

        }

    }
);



document.addEventListener(
    "DOMContentLoaded",
    function() {

        atualizarCarrinho();

    }
);



function abrirSaboresHotRoll() {

    const popup = document.getElementById("flavor-overlay");

    popup.classList.add("active");

}


function fecharSaboresHotRoll() {

    const popup = document.getElementById("flavor-overlay");

    popup.classList.remove("active");

}


function selecionarHotRoll(nome, preco) {

    adicionarCarrinho(
        nome,
        preco
    );

    fecharSaboresHotRoll();

}