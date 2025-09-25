const combustivel = document.getElementById("idCombustivel");
const litros = document.getElementById("idInLitros");
const btnCalculo = document.getElementById("idBtnCalcular");
const resultado = document.getElementById("idOnResultado");
function btnCalcular(){
    const tipoCombustivel = combustivel.value; // já vem como texto
    let quantidadeLitros = Number(litros.value);
    let saida;

    switch(tipoCombustivel){
        case "alcool":
            saida = quantidadeLitros * 4.805;
            break;
        case "gasolina":
            saida = quantidadeLitros * 5.953;
            break;
        case "diesel":
            saida = quantidadeLitros * 6.565;
            break;
        default:
            resultado.innerText = "Tipo de combustível inválido";
            return;
    }

    resultado.innerText = "O valor total a ser pago é R$ " + saida.toFixed(2);
}
