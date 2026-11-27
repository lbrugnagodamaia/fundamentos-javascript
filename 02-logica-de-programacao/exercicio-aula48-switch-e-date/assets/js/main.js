const data = new Date();
const diaSemana = data.getDay();
const mes = data.getMonth();
const diaMes = data.getDate();
const ano = data.getFullYear();
const hora = data.getHours();
const minutos = data.getMinutes();
let diaTexto;
let mesTexto;
const horaFormatada = String(hora).padStart(2, "0");
const minutosFormatados = String(minutos).padStart(2, "0");


switch (diaSemana) {
    case 0:
        diaTexto = 'Domingo';
        break;
    case 1:
        diaTexto = 'Segunda-feira';
        break;
    case 2:
        diaTexto = 'Terça-feira';
        break;
    case 3:
        diaTexto = 'Quarta-feira';
        break;
    case 4:
        diaTexto = 'Quinta-feira';
        break;
    case 5:
        diaTexto = 'Sexta-feira';
        break;
    case 6:
        diaTexto = 'Sábado';
        break;
    default:
        break;
}

switch (mes) {
    case 0:
        mesTexto = 'Janeiro';
        break;
    case 1:
        mesTexto = 'Fevereiro';
        break;
    case 2:
        mesTexto = 'Março';
        break;
    case 3:
        mesTexto = 'Abril';
        break;
    case 4:
        mesTexto = 'Maio';
        break;
    case 5:
        mesTexto = 'Junho';
        break;
    case 6:
        mesTexto = 'Julho';
        break;
    case 7:
        mesTexto = 'Agosto';
        break;
    case 8:
        mesTexto = 'Setembro';
        break;
    case 9:
        mesTexto = 'Outubro';
        break;
    case 10:
        mesTexto = 'Novembro';
        break;
    case 11:
        mesTexto = 'Dezembro';
        break;
    default:
        break;
}

const dataFormatada = `${diaTexto}, ${diaMes} de ${mesTexto} de ${ano}`;
const horaCompleta = `${horaFormatada}:${minutosFormatados}`;
const dataAtual = document.querySelector(".data-atual");
const horaAtual = document.querySelector(".hora-atual");

dataAtual.innerText = dataFormatada;
horaAtual.innerText = horaCompleta;