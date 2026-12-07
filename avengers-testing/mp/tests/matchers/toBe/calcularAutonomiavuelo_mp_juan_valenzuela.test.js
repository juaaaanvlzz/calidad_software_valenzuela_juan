const { calcularAutonomiaVuelo_mp_juan_valenzuela } =
    require('../../../src/matchers/toBe/calcularAutonomiavuelo_mp_juan_valenzuela');

describe('Autonomía del bus', () => {

    test('Calcula los kilómetros de autonomía', () => {
        const combustible = 100;
        const consumo = 5;
        const resultado =
            calcularAutonomiaVuelo_mp_juan_valenzuela(combustible, consumo);
        expect(resultado).toBe(17);
    });

    test('Calcula los kilómetros de autonomía con reserva', () => {
        const resultado =
            calcularAutonomiaVuelo_mp_juan_valenzuela(20, 5);
        expect(resultado).toBe(1);
    });

    test('Calcula la autonomía con reserva insuficiente', () => {
        const resultado =
            calcularAutonomiaVuelo_mp_juan_valenzuela(10, 5);
        expect(resultado).toBe(0);
    });
});
