export function calcola(a, op, b) {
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
      risultato = b;
  }
  if (Number.isInteger(risultato)) {
    return risultato.toString();
  } else {
    return Number.parseFloat(risultato.toFixed(10)).toString();
  }
}
