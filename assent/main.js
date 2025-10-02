// Colores disponibles (pares)
const colores = ["red", "blue", "green", "yellow", "purple", "red", "blue", "green", "yellow",];

// Mezclar colores aleatoriamente
function mezclar(array) {
  return array.sort(() => Math.random() - 0.5);
}

const coloresMezclados = mezclar(colores);
const tablero = document.querySelector("#tablero");

let seleccionados = [];
let botonesSeleccionados = [];

// Crear botones
coloresMezclados.forEach(color => {
  const btn = document.createElement("button");
  btn.classList.add("boton");
  btn.dataset.color = color;
  btn.addEventListener("click", () => manejarClick(btn));
  tablero.appendChild(btn);
});

function manejarClick(boton) {
  if (seleccionados.length < 2 && !botonesSeleccionados.includes(boton)) {
    // Mostrar color con CSS inline
    boton.style.backgroundColor = boton.dataset.color;
    seleccionados.push(boton.dataset.color);
    botonesSeleccionados.push(boton);

    if (seleccionados.length === 2) {
      setTimeout(verificarPareja, 800);
    }
  }
}

function verificarPareja() {
  const [color1, color2] = seleccionados;

  if (color1 === color2) {
    // Emparejados → desaparecen
    botonesSeleccionados.forEach(btn => btn.classList.add("oculto"));
  } else {
    // No son iguales → volver a gris
    botonesSeleccionados.forEach(btn => btn.style.backgroundColor = "gray");
  }

  // Reiniciar selección
  seleccionados = [];
  botonesSeleccionados = [];

  // Verificar si ya no quedan botones
  const restantes = document.querySelectorAll(".boton:not(.oculto)");
  if (restantes.length === 0) {
    setTimeout(() => alert("¡Felicidades! 🎉 Has completado el juego."), 300);
  }
}
