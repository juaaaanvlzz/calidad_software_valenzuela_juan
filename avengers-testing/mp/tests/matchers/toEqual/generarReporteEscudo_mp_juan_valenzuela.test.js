const { generarReporteEscudo_mp_juan_valenzuela } =
    require('../../../src/matchers/toEqual/generarReporteEscudo_mp_juan_valenzuela');

describe('Generación de reporte de tarifa', () => {

    test('Calcula el descuento aplicado y la tarifa final', () => {
        const tarifaBase = 100;
        const porcentajeDescuento = 50;
        const resultado = generarReporteEscudo_mp_juan_valenzuela(
            tarifaBase, porcentajeDescuento);
        expect(resultado).toEqual({
            tarifaBase,
            porcentajeDescuento,
            descuentoAplicado: 50,
            tarifaFinal: 50
        });
    });
});
