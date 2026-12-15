const { autorizarTurnoMaquina_mp_juan_valenzuela } =
    require('../../../../src/matchers/02_booleanos/toBeTruthy/autorizarTurnoMaquina_mp_juan_valenzuela');

describe('Autorización de apertura de estación de barbería', () => {

    test('Autoriza el turno si hay suficiente batería y nivel de desinfección', () => {
        const bateria = 60;
        const nivelDesinfeccion = 60;
        const danada = false;
        const resultado = autorizarTurnoMaquina_mp_juan_valenzuela(
            bateria, nivelDesinfeccion, danada);
        expect(resultado).toBeTruthy();
    });
});