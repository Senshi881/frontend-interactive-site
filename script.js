const frases = [
  "Nunca desista dos seus sonhos.",
  "Você é mais forte do que imagina.",
  "Cada dia é uma nova chance.",
  "A prática leva à perfeição.",
  "O sucesso é construído aos poucos."
];

function gerarFrase() {
  const numero = Math.floor(Math.random() * frases.length);
  document.getElementById("frase").innerText = frases[numero];
}