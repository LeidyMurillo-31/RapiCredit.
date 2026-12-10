const test = require("node:test");
const assert = require("node:assert");
const { procesarSalarios } = require("../JS/codigo");

test("Aprueba el préstamo cuando el promedio salarial es mayor a 3.000.000", function () {
  const resultado = procesarSalarios(3500000, 3200000, 3800000);
  assert.strictEqual(resultado.promedio, 3500000);
  assert.strictEqual(resultado.aprobado, true);
  assert.strictEqual(resultado.estado, "Aprobado");
});

test("Rechaza el préstamo cuando el promedio salarial es menor a 3.000.000", function () {
  const resultado = procesarSalarios(2500000, 2800000, 2200000);
  assert.strictEqual(resultado.promedio, 2500000);
  assert.strictEqual(resultado.aprobado, false);
  assert.strictEqual(resultado.estado, "Rechazado");
});

test("Rechaza el préstamo cuando el promedio es exactamente 3.000.000", function () {
  const resultado = procesarSalarios(3000000, 3000000, 3000000);
  assert.strictEqual(resultado.promedio, 3000000);
  assert.strictEqual(resultado.aprobado, false);
  assert.strictEqual(resultado.estado, "Rechazado");
});