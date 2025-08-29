// Botões de acessibilidade
const aumentar = document.getElementById('aumentar-fonte');
const diminuir = document.getElementById('diminuir-fonte');
const resetar = document.getElementById('resetar-fonte');

let tamanhoBase = 16;

if (aumentar) {
  aumentar.addEventListener('click', () => {
    tamanhoBase += 2;
    document.body.style.fontSize = `${tamanhoBase}px`;
  });
}

if (diminuir) {
  diminuir.addEventListener('click', () => {
    if (tamanhoBase > 10) {
      tamanhoBase -= 2;
      document.body.style.fontSize = `${tamanhoBase}px`;
    }
  });
}

if (resetar) {
  resetar.addEventListener('click', () => {
    tamanhoBase = 16;
    document.body.style.fontSize = `${tamanhoBase}px`;
  });
}
