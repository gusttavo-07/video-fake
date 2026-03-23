let current = 0;
const pages = document.querySelectorAll(".page");

/* TROCAR PÁGINA */
function showPage(i) {
  pages.forEach(p => p.classList.remove("active"));
  pages[i].classList.add("active");
  current = i;
}

function nextPage() {
  if (current < pages.length - 1) {
    showPage(current + 1);
  }
}

function prevPage() {
  if (current > 0) {
    showPage(current - 1);
  }
}

/* TEXTO */
const text = `Caros leitores,
É com grande entusiasmo que esta autora revela um acontecimento de extrema importância na alta sociedade: o vigésimo aniversário de uma jovem que, sem dúvida, tem conquistado todos ao seu redor com sua presença marcante e seu charme singular.
Ao completar 20 primaveras, ela deixa para trás mais um capítulo de sua história e inicia outro ainda mais promissor — repleto de sonhos, conquistas e, quem sabe, algumas surpresas dignas de serem comentadas.
Que esta nova fase seja tão radiante quanto sua essência.
Com os mais sinceros votos,
Lady Whistledown.`;

/* DIGITAÇÃO */
function startTyping() {
  const el = document.getElementById("typingText");
  if (!el) return;

  el.innerHTML = "";
  let i = 0;

  function type() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 30);
    }
  }

  type();
}

/* ABRIR CARTA */
let cartaAberta = false;

function openLetter() {
  if (cartaAberta) return;

  cartaAberta = true;

  const seal = document.getElementById("seal");
  const letter = document.getElementById("letterContent");

  seal.style.display = "none";
  letter.classList.remove("hidden");

  startTyping();
}

/* FOTO */
function toggleFoto() {
  const foto = document.getElementById("fotoCarta");
  const btn = document.getElementById("btnFoto");

  foto.classList.toggle("show");

  if (foto.classList.contains("show")) {
    btn.textContent = "Ocultar retrato 👁️";
  } else {
    btn.textContent = "Exibir retrato 👁️";
  }
}

/* MÚSICA */
const music = document.getElementById("bgMusic");
const btn = document.getElementById("soundBtn");

btn.onclick = () => {
  if (music.paused) {
    music.play();
    btn.textContent = "🔊";
  } else {
    music.pause();
    btn.textContent = "🔇";
  }
};