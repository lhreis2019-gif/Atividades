const Raio = document.getElementById("idRaio");
const Altura = document.getElementById("idAltura");
const tipoCalculo = document.getElementById("idTipoCalculo");
const resultado = document.getElementById("idOnResultado");
const btnCalcular = document.getElementById("idBtnCalcular");

function btnCalculo() {
const raio = Number(Raio.value);
const altura = Number(Altura.value);
const tipoDeCalculo = Number(tipoCalculo.value);
let strCalculo = "";
let resultadoVolume = 0;
let resultadoArea = 0;

switch (tipoDeCalculo) {
    case 1:
        strCalculo = "Área do Cone Reto";
        resultadoVolume = (Math.PI * raio * raio * altura) / 3;
        resultadoArea = Math.PI * raio * (raio + Math.sqrt((raio * raio) + (altura * altura)));
        break;
    case 2:
        strCalculo = "Volume do Cilindro";
        resultadoVolume = Math.PI * (raio * raio) * altura;
        resultadoArea = 2 * Math.PI * raio * altura;
        break;
    case 3:
        strCalculo = "Volume da Esfera";
        resultadoVolume = (4 / 3) * Math.PI * Math.pow(raio, 3);
        resultadoArea = 4 * Math.PI * (raio * raio);
        break;
    default:
        strCalculo = "Tipo de cálculo inválido";
        resultadoVolume = 0;
}
const saida = "Tipo de Cálculo: " + strCalculo;
const saida2 = ("Volume: " + resultadoVolume.toFixed(3) + "\n" + " Área: " + resultadoArea.toFixed(3));
resultado.innerText = (saida + "\n" + saida2);
}
