// 1. Prendo gli elementi della pagina
const display = document.querySelector('.display');
const tasti = document.querySelectorAll('.tasti button');

let primoNumero = null;
let operatore = null;
let nuovoNumero = false;

function calcola(a, op, b) {
  switch (op) {
    case '+':
      return a + b;
    case '−':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return a / b;
    default:
      return b;
  }
}

// 2. Ad ogni tasto aggiungo un "ascolatore" del clic
tasti.forEach(function (tasto) {
  tasto.addEventListener('click', function () {
    const valore = tasto.textContent;
    let check = true;
    if (display.textContent === 'Errore: divisione per zero') {
      check = false;
    }

    if ('÷×−+'.includes(valore)) {
      if (!check) {
        return;
      }
      primoNumero = Number(display.textContent);
      operatore = valore;
      nuovoNumero = true;
      return;
    }

    if (valore === '=') {
      if (!check) {
        return;
      }
      const secondoNumero = Number(display.textContent);
      if (operatore === '÷' && secondoNumero === 0) {
        display.textContent = 'Errore: divisione per zero';
        primoNumero = null;
        operatore = null;
        nuovoNumero = true;
        return;
      }
      display.textContent = calcola(primoNumero, operatore, secondoNumero);
      nuovoNumero = true;
      return;
    }

    if (valore === 'C') {
      display.textContent = '0';
      primoNumero = null;
      operatore = null;
      nuovoNumero = false;
      return;
    }

    if (nuovoNumero || display.textContent === '0') {
      display.textContent = valore;
      nuovoNumero = false;
    } else {
      display.textContent += valore;
    }
  });
});
