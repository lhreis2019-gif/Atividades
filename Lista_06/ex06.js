const notaUm = document.getElementById("idNota1");
const notaDois = document.getElementById("idNota2");
const notaTres = document.getElementById("idNota3");
const tipoMedia = document.getElementById("idTipoMedia");
const btnCalculo = document.getElementById("btnCalcular")
const resultado = document.getElementById("idOnResultado");
function calcularMedia() {
    let strMedia = "";
    let nota1 = Number(notaUm.value);
    let nota2 = Number(notaDois.value);
    let nota3 = Number(notaTres.value);
    let tipoDeMedia = Number(tipoMedia.value);
    let media = 0;

switch(tipoDeMedia){
    case 1:
        strMedia = " Media Aritmética ";
        media = (nota1 + nota2 + nota3) / 3;
        break;
    case 2:
        strMedia = " Media Ponderada ";
        media = ((nota1 * 5) + (nota2 * 3) + (nota3 * 2)) / (5 + 3 + 2);
        break;
    case 3:
        strMedia = " Media Harmônica ";
        media = (3/((1/nota1)+(1/nota2)+(1/nota3)));
        break;
    case 4:
        strMedia = " Media Geométrica ";
        media = Math.cbrt(nota1 * nota2 * nota3);
        break;
    case 5:
        strMedia = " Média Quadrática ";
        media = Math.sqrt((Math.pow(nota1,2) + Math.pow(nota2,2) + Math.pow(nota3,2))/3);
        break;
        default:
        strMedia = " Tipo de média inválida ";
        media = 0;
        break;        
}
const saida = "Tipo de Media: " + strMedia;
const saida2 = "Media: "+ media;
resultado.innerText = (saida+ "\n" +saida2);
}