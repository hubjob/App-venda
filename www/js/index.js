fetch('js/backend.json')
   .then(response => response.json())
   .then(data => {
     // SALVAR OS DADOS VINDO DO BACKEND LOCALMENTE
     localStorage.setItem('produtos', JSON.stringify(data));
     console.log('Dados do produtos salvos no localStorage');

     // SIMULAR CARREGAMENTO ONLINE
     setTimeout(() => {
         // ESVAZIAR A AREA DE PRODUTOS
         $("#produtos").empty();

         data.forEach(produto => {
            var precoFormatado = Number(produto.preco_promocional).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

            var produtoHTML = `
            <!--Item card -->
            <div class="item-card">
                <a data-id="${produto.id}" href="#" class="item">
                    <div class="img-container">
                        <img src="${produto.imagem}">
                    </div>
                    <div class="nome-rating">
                        <span class="color-gray">${produto.nome}</span>
                        <span class="bold margin-right">
                            <i class="mdi mdi-star"></i>
                            ${produto.rating}
                        </span>
                    </div>
                    <div class="price">${precoFormatado}</div>
                </a>
            </div>
            `;

            $("#produtos").append(produtoHTML);
         });

         // Delegação de evento para itens criados dinamicamente
$("#produtos").on("click", ".item", function () {
    var id = $(this).attr('data-id');
    localStorage.setItem('detalhe', id);
    app.views.main.router.navigate('/detalhes/');
});


     }, 1000);
     
})
.catch(error => console.error('Erro ao carregar os dados do backend: ' + error));


// VER QUANTOS ITENS TEM NO CARRINHO
setTimeout(() => {
var carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    // ALIMENTAR O CONTADOR DA SACOLA
    $('.btn-cart').attr('data-count', carrinho.length);
}, 300);
