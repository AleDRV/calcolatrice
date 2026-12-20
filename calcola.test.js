import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcola } from './calcola.js';

test('somma due numeri', () => {
  assert.equal(calcola(2, '+', 3), '5');
});

test('sottrae due numeri', () => {
  assert.equal(calcola(5, '−', 2), '3');
});

test('moltiplica due numeri', () => {
  assert.equal(calcola(4, '×', 3), '12');
});

test('divide due numeri', () => {
  assert.equal(calcola(10, '÷', 2), '5');
});

test('divide per zero', () => {
  assert.equal(calcola(10, '÷', 0), 'Errore');
});

test('gestisce numeri decimali', () => {
  assert.equal(calcola(0.1, '+', 0.2), '0.3');
});

test('calcola senza operatore', () => {
  assert.equal(calcola(null, null, 3), '3');
});
