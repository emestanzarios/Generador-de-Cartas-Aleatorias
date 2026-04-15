import "bootstrap";
import "./style.css";

function generarNumeroAzar() {
  const valores = [2, 3, 4, 5, 6, 7, 8, 9, 10, "A", "J", "Q", "K"];
  const indice = Math.floor(Math.random() * valores.length);
  return valores[indice];
}   

function generarIconoAleatorio() {
  const iconos = [
    'bi-suit-heart-fill icono-rojo',
    'bi-suit-diamond-fill icono-rojo',
    'bi-suit-spade-fill',
    'bi-suit-club-fill'
  ];
  const icono = iconos[Math.floor(Math.random() * iconos.length)];
  return `<i class="bi ${icono}"></i>`;
}

window.onload = function () {
  document.querySelector(".center-line").innerHTML = generarNumeroAzar();
  
  const icono = generarIconoAleatorio();
  document.querySelector(".icono-left .icono").innerHTML = icono;
  document.querySelector(".icono-right .icono").innerHTML = icono;
};
