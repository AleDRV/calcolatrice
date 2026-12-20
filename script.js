const display = document.querySelector('.display');
const tasti = document.querySelectorAll('.tasti button');

let primoNumero = null;
let operatore = null;
let nuovoNumero = false;
let inErrore = false;

function calcola(a, op, b) {
  let risultato;
  switch (op) {
    case '+':
      risultato = a + b;
      break;
    case '−':
      risultato = a - b;
      break;
    case '×':
      risultato = a * b;
      break;
    case '÷':
      if (b === 0) {
        return 'Errore';
      }
      risultato = a / b;
      break;
    default:
      return b;
  }
  if (Number.isInteger(risultato)) {
    return risultato.toString();
  } else {
    return Number.parseFloat(risultato.toFixed(10)).toString();
  }
}

function premiTasto(valore) {
  if (valore === '.') {
    if (inErrore) {
      return;
    }
    if (nuovoNumero || display.textContent === '0') {
      display.textContent = '0.';
      nuovoNumero = false;
      inErrore = false;
    }
    if (!display.textContent.includes('.')) {
      display.textContent += '.';
    }
    return;
  }

  if ('÷×−+'.includes(valore)) {
    if (inErrore) {
      return;
    }
    if (primoNumero !== null && operatore !== null && !nuovoNumero) {
      const secondoNumero = Number(display.textContent);
      display.textContent = calcola(primoNumero, operatore, secondoNumero);
      if (display.textContent === 'Errore') {
        inErrore = true;
        primoNumero = null;
        operatore = null;
        nuovoNumero = true;
        return;
      }
    }
    primoNumero = Number(display.textContent);
    operatore = valore;
    nuovoNumero = true;
    return;
  }

  if (valore === '=') {
    if (inErrore) {
      return;
    }
    const secondoNumero = Number(display.textContent);
    display.textContent = calcola(primoNumero, operatore, secondoNumero);
    if (display.textContent === 'Errore') {
      inErrore = true;
      primoNumero = null;
      operatore = null;
    }
    nuovoNumero = true;
    return;
  }

  if (valore === 'C') {
    display.textContent = '0';
    primoNumero = null;
    operatore = null;
    nuovoNumero = false;
    inErrore = false;
    return;
  }

  if (nuovoNumero || display.textContent === '0') {
    display.textContent = valore;
    nuovoNumero = false;
    inErrore = false;
  } else {
    display.textContent += valore;
  }
}

tasti.forEach(function (tasto) {
  tasto.addEventListener('click', function () {
    premiTasto(tasto.textContent);
  });
});

const keyMap = {
  0: '0',
  1: '1',
  2: '2',
  3: '3',
  4: '4',
  5: '5',
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  '.': '.',
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷',
  '=': '=',
  Enter: '=',
  Escape: 'C',
  Backspace: 'C',
};

document.addEventListener('keydown', function (evento) {
  const valore = keyMap[evento.key];
  if (valore) {
    evento.preventDefault();
    premiTasto(valore);
  }
});
