function verificarSenha() {
  const senha = document.getElementById("senha").value;

  if (senha === "1234") {
    document.getElementById("telaSenha").style.display = "none";
    document.getElementById("site").classList.remove("hidden");
  } else {
    alert("Senha errada 💔");
  }
}

const mensagens = [
  "Esse dia foi especial ❤️",
  "Eu amo esse momento 💖",
  "Aqui eu já sabia que era você ✨",
  "Nunca vou esquecer esse dia 💕",
  "Você faz tudo melhor 💖",
  "Só felicidade nesse dia 😍",
  "Meu lugar favorito é com você ❤️",
  "Te escolheria mil vezes 💖"
];

function abrirFoto(index) {
  const modal = document.getElementById("modal");
  const img = document.getElementById("imagemModal");
  const texto = document.getElementById("textoModal");

  const imagens = document.querySelectorAll(".post img");

  if (!imagens[index]) return;

  img.src = imagens[index].src;
  texto.innerText = mensagens[index] || "";

  modal.style.display = "flex";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
}

/* CURTIR */
document.querySelectorAll(".like").forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.stopPropagation();

    this.textContent = this.textContent === "🤍" ? "❤️" : "🤍";
  });
});

/* ABAS */
function trocarAba(event, nome) {
  document.querySelectorAll(".aba").forEach(a => a.classList.remove("ativa"));
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("ativo"));

  document.getElementById(nome).classList.add("ativa");
  event.target.classList.add("ativo");
}

const videos = document.querySelectorAll(".reel video");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const video = entry.target;

    if (entry.isIntersecting) {
      video.play();
    } else {
      video.pause();
    }
  });
}, {
  threshold: 0.7
});

videos.forEach(video => {
  observer.observe(video);
});

// CURTIR
document.querySelectorAll(".btn-like").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    const reel = btn.closest(".reel");

    // troca coração
    btn.textContent = btn.textContent === "❤️" ? "🤍" : "❤️";

    // cria animação
    const coracao = document.createElement("span");
    coracao.classList.add("coracao-animado");
    coracao.textContent = "❤️";

    reel.appendChild(coracao);

    setTimeout(() => {
      coracao.remove();
    }, 600);
  });
});

// SOM
document.querySelectorAll(".btn-som").forEach((btn, i) => {
  const video = document.querySelectorAll(".reel video")[i];

  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    video.muted = !video.muted;
    btn.textContent = video.muted ? "🔇" : "🔊";
  });
});

// DUPLO CLIQUE PARA CURTIR (REELS)
document.querySelectorAll(".reel video").forEach(video => {
  video.addEventListener("dblclick", (e) => {

    const reel = video.closest(".reel");
    const likeBtn = reel.querySelector(".btn-like");

    // ativa coração
    likeBtn.textContent = "❤️";

    // cria animação
    const coracao = document.createElement("span");
    coracao.classList.add("coracao-animado");
    coracao.textContent = "❤️";

    reel.appendChild(coracao);

    setTimeout(() => {
      coracao.remove();
    }, 600);

  });
});