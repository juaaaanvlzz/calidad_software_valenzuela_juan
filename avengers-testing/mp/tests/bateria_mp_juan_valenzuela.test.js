const { calcularBateriaRestante_mp_juan_valenzuela }
    = require('../src/bateria_mp_juan_valenzuela');

test('calcularBateriaRestante_mp_juan_valenzuela', () => {
    const resultado =
        calcularBateriaRestante_mp_juan_valenzuela(100, 5, 10);
    expect(resultado).toBe(50);
});

test('Calcula la bateria restante tras turnos de corte clasico', () => {
    const resultado = calcularBateriaRestante_mp_juan_valenzuela(100, 3, 15);
    expect(resultado).toBe(55);
});

test('Calcula la bateria restante tras cortes rapidos de barba', () => {
    const resultado = calcularBateriaRestante_mp_juan_valenzuela(80, 2, 10);
    expect(resultado).toBe(60);
});