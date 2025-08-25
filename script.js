window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;

  // cada div wrapper cai em velocidade diferente
  document.getElementById("rei").style.transform =
    `translateY(${scrollY * 0.8}px)`;

  document.getElementById("peao-branco").style.transform =
    `translateY(${scrollY * 0.7}px)`;

  document.getElementById("bispo-branco").style.transform =
    `translateY(${scrollY * 0.63}px)`;

  document.getElementById("rainha-preta").style.transform =
    `translateY(${scrollY * 0.7}px)`;

  document.getElementById("peao-preto1").style.transform =
    `translateY(${scrollY * 0.6}px)`;

  document.getElementById("peao-preto2").style.transform =
    `translateY(${scrollY * 0.85}px)`;

  document.getElementById("bispo-branco2").style.transform =
    `translateY(${scrollY * 0.63}px)`;

  document.getElementById("peao-branco-blur").style.transform =
    `translateY(${scrollY * 0.45}px)`;

  document.getElementById("peao-preto-blur").style.transform =
    `translateY(${scrollY * 0.45}px)`;
});

// ---- Mostrar botão após o parallax ----
window.addEventListener("scroll", () => {
  const sectionPecas = document.querySelector(".section-pecas");
  const botao = document.getElementById("btn-jogar");

  let fimSection = sectionPecas.offsetTop + sectionPecas.offsetHeight;

  if (window.scrollY >= fimSection + 400) {
    botao.style.opacity = "1";
    botao.style.visibility = "visible";
  } else {
    botao.style.opacity = "0";
    botao.style.visibility = "hidden";
  }
});