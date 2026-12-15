const { costoTotalServicios_mp_juan_valenzuela }
    = require('../src/costoTotalServicios_mp_juan_valenzuela');

test('costoTotalServicios_mp_juan_valenzuela corte clasico', () => {
    const resultado = costoTotalServicios_mp_juan_valenzuela(100, 5, 0.15);
    expect(resultado).toBe(575);
});

test('costoTotalServicios_mp_juan_valenzuela combo barba y corte', () => {
    const resultado = costoTotalServicios_mp_juan_valenzuela(200, 2, 0.15);
    expect(resultado).toBe(460);
});