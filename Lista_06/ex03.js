const operacao = document.getElementById("tipoDeoperacao");
const numeroUm = document.getElementById("idInNumeroUm");
const numeroDois = document.getElementById("idInNumeroDois");
const resultado = document.getElementById("idOnResultado");
const btnCalculo = document.getElementById("idBtnCalcular");
function btnCalcular() {
    const operacaoEscolhida = operacao.value;
    const valorUm = Number(numeroUm.value);
    const valorDois = Number(numeroDois.value);
    let resultadoCalculo;
    switch (operacaoEscolhida) {
        case "soma":
            resultadoCalculo = valorUm + valorDois;
        break;
        case "subtracao":
            resultadoCalculo = valorUm - valorDois;
        break;
        case "multiplicacao":
            resultadoCalculo = valorUm * valorDois;
        break;
        case "divisao":
            resultadoCalculo = valorUm / valorDois;
        break;
        default:
            resultadoCalculo = "Opção inválida";
        break;
    }
    resultado.innerText = "O resultado "+ operacaoEscolhida +" é igual há "+ (Math.trunc(resultadoCalculo));
}