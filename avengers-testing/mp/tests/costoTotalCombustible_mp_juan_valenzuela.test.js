const { costoTotalCombustible_mp_juan_valenzuela }
    = require('../src/costoTotalCombustible_mp_juan_valenzuela');

test('costoTotalCombustible_mp_juan_valenzuela bus urbano', () => {
    const resultado = costoTotalCombustible_mp_juan_valenzuela(100, 5, 0.15);
    expect(resultado).toBe(575);
});

test('costoTotalCombustible_mp_juan_valenzuela bus interprovincial', () => {
    const resultado = costoTotalCombustible_mp_juan_valenzuela(200, 2, 0.15);
    expect(resultado).toBe(460);
});
