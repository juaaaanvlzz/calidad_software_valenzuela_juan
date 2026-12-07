const { calcularEnergiaRestante_mp_juan_valenzuela }
    = require('../src/energia_mp_juan_valenzuela');

test('calcularEnergiaRestante_mp_juan_valenzuela', () => {
    const resultado =
        calcularEnergiaRestante_mp_juan_valenzuela(100, 5, 10);
    expect(resultado).toBe(50);
});

test('Calcula el combustible de una ruta urbana', () => {
    const resultado = calcularEnergiaRestante_mp_juan_valenzuela(100, 3, 15);
    expect(resultado).toBe(55);
});

test('Calcula el combustible de una ruta de reconocimiento', () => {
    const resultado = calcularEnergiaRestante_mp_juan_valenzuela(80, 2, 10);
    expect(resultado).toBe(60);
});
