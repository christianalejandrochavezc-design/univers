const paginas = document.querySelectorAll(".pagina");
const musica = document.getElementById("musica");
const libro = document.getElementById("libro");

let actual = 0;
let inicioX = 0;

/* INICIAR */
function iniciar() {
  musica.play();
  mostrar(1);
}

function mostrar(i) {
  paginas[actual].classList.remove("activa");
  actual = i;
  paginas[actual].classList.add("activa");
}

/* BOTONES */
function siguiente() {
  if (actual < paginas.length - 1) mostrar(actual + 1);
}

function anterior() {
  if (actual > 0) mostrar(actual - 1);
}

/* DESLIZAR */
libro.addEventListener("touchstart", e => {
  inicioX = e.touches[0].clientX;
});

libro.addEventListener("touchend", e => {
  let finX = e.changedTouches[0].clientX;
  let diff = finX - inicioX;

  if (diff < -50) siguiente();
  if (diff > 50) anterior();
});
