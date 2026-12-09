const { calcularAutonomiaVuelo_mp_guailla_ruby } =
    require('../../../../src/matchers/toBe/calcularAutonomiavuelo_mp_guailla_ruby');

describe('Autonomía del bus', () => {

    test('Calcula los kilómetros de autonomía', () => {
        const combustible = 100;
        const consumo = 5;
        const resultado =
            calcularAutonomiaVuelo_mp_guailla_ruby(combustible, consumo);
        expect(resultado).toBe(17);
    });

    test('Calcula los kilómetros de autonomía con reserva', () => {
        const resultado =
            calcularAutonomiaVuelo_mp_guailla_ruby(20, 5);
        expect(resultado).toBe(1);
    });

    test('Calcula la autonomía con reserva insuficiente', () => {
        const resultado =
            calcularAutonomiaVuelo_mp_guailla_ruby(10, 5);
        expect(resultado).toBe(0);
    });
});
