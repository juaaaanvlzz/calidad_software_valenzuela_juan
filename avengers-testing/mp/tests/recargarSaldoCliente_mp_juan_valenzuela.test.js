const { recargarSaldoCliente_mp_juan_valenzuela } = require('../src/recargarSaldoCliente_mp_juan_valenzuela');

test('Recargar saldo de tarjeta de cliente frecuente 1', () => {
    const resultado = recargarSaldoCliente_mp_juan_valenzuela(50, 25);
    expect(resultado).toBe(75);
});

test('Recargar saldo de tarjeta de cliente frecuente 2', () => {
    const resultado = recargarSaldoCliente_mp_juan_valenzuela(40, 20);
    expect(resultado).toBe(60);
});