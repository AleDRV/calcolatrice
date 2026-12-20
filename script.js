// 1. Prendo gli elementi della pagina
const display = document.querySelector('.display');
const tasti = document.querySelectorAll('.tasti button');

// 2. Ad ogni tasto aggiungo un "ascolatore" del clic
tasti.forEach(function (tasto) {
  tasto.addEventListener('click', function () {
    const valore = tasto.textContent;

    if (valore === 'C') {
      display.textContent = '0';
    } else if (display.textContent === '0') {
      display.textContent = valore;
    } else {
      display.textContent += valore;
    }
  });
});
