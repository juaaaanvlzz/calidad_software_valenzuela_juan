const { calcularAntiguedadEquipo_mp_juan_valenzuela }
    = require('../src/antiguedad_mp_juan_valenzuela');

test('Calcular antigüedad de la silla de barbero', () => {
    const resultado = calcularAntiguedadEquipo_mp_juan_valenzuela(2026, 2015);
    expect(resultado).toBe(11);
});