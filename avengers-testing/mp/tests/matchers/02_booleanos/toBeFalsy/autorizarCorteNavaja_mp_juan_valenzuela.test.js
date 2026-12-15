const { autorizarCorteNavaja_mp_juan_valenzuela } =
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCorteNavaja_mp_juan_valenzuela');

describe('Autorización de corte con navaja por filo', () => {
    test('Esperar negativa de autorizar el corte con navaja', () => {
        const bateriaMaquina = 60;
        const filoNavaja = 40;

        const resultado = autorizarCorteNavaja_mp_juan_valenzuela(bateriaMaquina, filoNavaja);
        expect(resultado).toBeFalsy();
    });
});
