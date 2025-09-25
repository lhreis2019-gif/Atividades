const condicaoDePagamento = document.getElementById("idInPagamento");
const btnCondicao = document.getElementById("idBtVerificar");
const resultado = document.getElementById("idOnResultado");

function btnCondicaoPagamento() {
    const pagamento = Number(condicaoDePagamento.value);
    
    switch (pagamento) {
        case 1:
            resultado.innerText = "À vista, dinheiro ou cheque, 10% de desconto";
            break;
        case 2:
            resultado.innerText = "À vista,cartão de crédito, 5% de desconto";
            break;
        case 3:
            resultado.innerText = "Em duas vezes, preço normal de etiqueta sem juros";
            break;
        case 4:
            resultado.innerText = "Em três vezes, preço normal de etiqueta mais juros de 10%";
            break;
        default:
            resultado.innerText = "Opção inválida";
            break;
    }
}