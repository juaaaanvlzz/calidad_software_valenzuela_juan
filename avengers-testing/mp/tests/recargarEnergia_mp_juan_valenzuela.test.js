const { recargarEnergia_mp_juan_valenzuela } = require('../src/recargarEnergia_mp_juan_valenzuela');

test('Recargar saldo de tarjeta 1', () => {
    const resultado = recargarEnergia_mp_juan_valenzuela(50, 25);
    expect(resultado).toBe(75);
});

test('Recargar saldo de tarjeta 2', () => {
    const resultado = recargarEnergia_mp_juan_valenzuela(40, 20);
    expect(resultado).toBe(60);
});
