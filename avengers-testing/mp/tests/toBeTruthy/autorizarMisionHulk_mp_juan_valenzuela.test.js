const { autorizarMisionHulk_mp_juan_valenzuela } =
    require('../../src/matchers/toBeTruthy/autorizarMisionHulk_mp_juan_valenzuela');

describe('Autorización de salida de unidad', () => {

    test('Autoriza la salida si hay suficiente combustible y revisión técnica', () => {
        const combustible = 60;
        const revisionTecnica = 60;
        const averiado = false;
        const resultado = autorizarMisionHulk_mp_juan_valenzuela(
            combustible, revisionTecnica, averiado);
        expect(resultado).toBeTruthy();
    });
});
