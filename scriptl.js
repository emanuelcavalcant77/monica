document.addEventListener("DOMContentLoaded", () => {
  const botao = document.querySelector("button");
  const resultado = document.getElementById("resultado");

  botao.addEventListener("click", () => {
    const M = Number(document.getElementById("idadeMonica").value);
    const A = Number(document.getElementById("idadeFilho1").value);
    const B = Number(document.getElementById("idadeFilho2").value);

    if (!M || !A || !B) {
      resultado.textContent = "Por favor, preencha todas as idades.";
      resultado.style.color = "red";
      return;
    }

    const C = M - (A + B);
    const maisVelho = Math.max(A, B, C);

    resultado.style.color = "#333";
    resultado.innerHTML = `O filho mais velho tem <strong>${maisVelho}</strong> anos.`;
  });
});
