const moeda = document.getElementById("idInMoeda");
const valor = document.getElementById("idInValor");
const btnCalculo = document.getElementById("idBtnCalcular");
const resultado = document.getElementById("idOnResultado");
function btnCalcular(){
    const tipoMoeda = moeda.value; // já vem como texto
    let valorConvertido = Number(valor.value);
    let saida;

    switch(tipoMoeda){
        case "Euro":
            saida =  valorConvertido* 4.805;
            break;
        case "Libra Esterlina":
            saida = valorConvertido * 5.953;
            break;
        case "Dólar":
            saida = valorConvertido * 6.565;
            break;
            case "Iene":
            saida = valorConvertido * 3.018;
            break;
        default:
            resultado.innerText = "Tipo de moeda inválido";
            return;
    }

    resultado.innerText = "O valor total convertido em R$ é " + saida;
}
