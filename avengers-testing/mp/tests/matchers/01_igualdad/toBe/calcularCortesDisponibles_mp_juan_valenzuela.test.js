const { calcularCortesDisponibles_mp_juan_valenzuela } =
    require('../../../../src/matchers/01_igualdad/toBe/calcularCortesDisponibles_mp_juan_valenzuela');

describe('Autonomía de la máquina inalámbrica', () => {

    test('Calcula la cantidad de cortes disponibles', () => {
        const bateria = 100;
        const consumo = 5;
        const resultado =
            calcularCortesDisponibles_mp_juan_valenzuela(bateria, consumo);
        expect(resultado).toBe(17);
    });

    test('Calcula los cortes disponibles considerando la reserva', () => {
        const resultado =
            calcularCortesDisponibles_mp_juan_valenzuela(20, 5);
        expect(resultado).toBe(1);
    });

    test('Calcula los cortes cuando la batería es inferior a la reserva', () => {
        const resultado =
            calcularCortesDisponibles_mp_juan_valenzuela(10, 5);
        expect(resultado).toBe(0);
    });
});