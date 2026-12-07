const { calcularEdad_mp_juan_valenzuela }
    = require('../src/edad_mp_juan_valenzuela');

test('Calcular antigüedad de la unidad', () => {
    const resultado = calcularEdad_mp_juan_valenzuela(2026, 2015);
    expect(resultado).toBe(11);
});
