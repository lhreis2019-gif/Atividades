const tamanhoDaLavoura = document.getElementById("idTamanhoLavoura");
const tipoPulverizacao = document.getElementById("idTipoPulverizacao");
const nomeAgricultor =document.getElementById("idNomeAgricultor");
const btnCalculo = document.getElementById("idBtnCalcular");
const resultado = document.getElementById("idOnResultado");

function btnCalcular() {
let strTipoDePulverizacao = "";
let tamanhoLavoura = Number(tamanhoDaLavoura.value);
let tipoDePulverizacao = Number(tipoPulverizacao.value);
let nomeDoAgricultor = String(nomeAgricultor.value);
let valorAPagar = 0;


    switch (tipoDePulverizacao) {
    case 1:
        strTipoDePulverizacao = "contra ervas daninhas, 50 reais por acre";
        valorAPagar = tamanhoLavoura * 50;
        break;
        case 2:
        strTipoDePulverizacao = "pulverização contra gafanhotos, R$ 100,00 por acre";
        valorAPagar = tamanhoLavoura * 100;
        break;
        case 3:
        strTipoDePulverizacao = "pulverização contra broca, R$ 150,00 por acre";
        valorAPagar = tamanhoLavoura * 150;
        break;
        case 4:
        strTipoDePulverizacao = "pulverização contra tudo acima, R$ 250,00 por acre";
        valorAPagar = tamanhoLavoura * 250;
        break;
        default:
        strTipoDePulverizacao = "Tipo de pulverização inválido";
        valorAPagar = 0;
        break;

    }
    if (tamanhoLavoura >300) {
        valorAPagar = valorAPagar - (valorAPagar * 0.05);
    }else if (valorAPagar > 10750){
        valorAPagar = valorAPagar - 10750;
        valorAPagar = valorAPagar - (valorAPagar * 0.10);
    }

       
const saida = "Nome do agricultor: " + nomeDoAgricultor;
const saida1 = "Tipo de pulverizacao: " + strTipoDePulverizacao;
const saida2 = "Valor a ser pago: R$: "+ valorAPagar;
resultado.innerText = (saida + "\n" +saida1+ "\n" +saida2);

}