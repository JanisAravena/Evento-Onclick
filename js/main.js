// 1. Cuando sé de clic en el botón “Iniciar sesión” este debe cambiar a “Cerrar sesión”.
const botonSesion = document.querySelector(".cerrar");

botonSesion.onclick = function () {
  if (botonSesion.innerHTML == "Iniciar Sesión") {
    botonSesion.innerHTML = "Cerrar Sesión";
  } else {
    botonSesion.innerHTML = "Iniciar Sesión";
  }
};

// 2. Cuando se da clic en “Agregar definición” el botón debe desaparecer
const botonAgregar = document.querySelector(".agregar");

botonAgregar.onclick = function () {
  botonAgregar.remove();
};

// 3. Botones Me Gusta
function darMeGusta(boton) {
  let tarjeta = boton.parentElement;
  let titulo = tarjeta.querySelector("h2").innerText;
  let contador = boton.querySelector(".contador");
  let likes = parseInt(contador.innerText);
  likes++;
  contador.innerText = likes;
  alert("Te gustó la definición: " + titulo);
}
