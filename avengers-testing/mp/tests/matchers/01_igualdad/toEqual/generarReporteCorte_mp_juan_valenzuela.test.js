const { generarReporteCorte_mp_juan_valenzuela } =
    require('../../../../src/matchers/01_igualdad/toEqual/generarReporteCorte_mp_juan_valenzuela');

describe('Generación de reporte de tarifa de corte', () => {

    test('Calcula el descuento aplicado y la tarifa final del servicio', () => {
        const tarifaBase = 100;
        const porcentajeDescuento = 50;
        const resultado = generarReporteCorte_mp_juan_valenzuela(
            tarifaBase, porcentajeDescuento);
        expect(resultado).toEqual({
            tarifaBase,
            porcentajeDescuento,
            descuentoAplicado: 50,
            tarifaFinal: 50
        });
    });
});