const {
    generarCodigoCita_mp_juan_valenzuela,
    transferirProductos_mp_juan_valenzuela
} = require('../../../src/matchers/07_string/codigosBarberia_mp_juan_valenzuela');

describe('Prueba generar codigo de cita', () => {
    test('El codigo comienza con BARB', () => {
        const resultado = generarCodigoCita_mp_juan_valenzuela('Vip', 25);
        expect(resultado).toMatch(/^BARB/);
    });
});

describe('Transferencia de productos de barberia', () => {
    test('Transfiere productos correctamente', () => {
        const resultado = transferirProductos_mp_juan_valenzuela(80, 40, 20);
        expect(resultado).toEqual({
            stockOrigen: 60,
            stockDestino: 60
        });
    });

    test('Rechaza una transferencia de cero o menos unidades', () => {
        expect(() => {
            transferirProductos_mp_juan_valenzuela(20, 40, -30);
        }).toThrow("La cantidad debe ser mayor que cero");
    });

    test('Rechaza una transferencia de stock insuficiente', () => {
        expect(() => {
            transferirProductos_mp_juan_valenzuela(20, 40, 30);
        }).toThrow("Stock insuficiente");
    });

    test('Impide superar la capacidad maxima', () => {
        expect(() => {
            transferirProductos_mp_juan_valenzuela(80, 90, 20);
        }).toThrow("Capacidad maxima superada");
    });

    test('Comprueba el tipo de excepcion', () => {
        expect(() => {
            transferirProductos_mp_juan_valenzuela(80, 90, 20);
        }).toThrow(Error);
    });
});
