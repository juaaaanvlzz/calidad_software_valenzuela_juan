const {
    calcularClientesAtendidos_mp_juan_valenzuela,
    calcularIngresosBarberia_mp_juan_valenzuela,
    procesarLecturaCaja_mp_juan_valenzuela
} = require('../../../src/matchers/04_numericos/calcularAtencionBarberia_mp_juan_valenzuela');

describe('Prueba de clientes atendidos en barbería', () => {

    test('Prueba mayor o igual que', () => {
        const resultado = calcularClientesAtendidos_mp_juan_valenzuela(
            100, 4, true);
        expect(resultado).toBeGreaterThanOrEqual(200);
        expect(resultado).toBeLessThanOrEqual(200);
    });

    test('Prueba menor que', () => {
        const resultado = calcularClientesAtendidos_mp_juan_valenzuela(
            20, 4, true);
        expect(resultado).toBeGreaterThan(100);
        expect(resultado).toBeLessThan(1000);
    });
});

describe('Ingresos de barberia', () => {

    test('Cercano', () => {
        const resultado = calcularIngresosBarberia_mp_juan_valenzuela(
            0.1, 0.2, 0.4);
        expect(resultado).toBeCloseTo(0.7, 5);
    });
});

describe('Procesar lectura de caja', () => {

    test('Recibir numero', () => {
        const resultado = procesarLecturaCaja_mp_juan_valenzuela(
            "20.5");
        expect(resultado).toBe(20.5);
    });

    test('Recibir NaN', () => {
        const resultado = procesarLecturaCaja_mp_juan_valenzuela(
            "ERROR_CAJA");
        expect(resultado).toBeNaN();
    });
});
