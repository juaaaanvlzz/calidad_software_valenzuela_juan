const { autorizarMisionHulk_mp_guailla_ruby } =
    require('../../src/matchers/toBeTruthy/autorizarMisionHulk_mp_guailla_ruby');

describe('Autorización de salida de unidad', () => {

    test('Autoriza la salida si hay suficiente combustible y revisión técnica', () => {
        const combustible = 60;
        const revisionTecnica = 60;
        const averiado = false;
        const resultado = autorizarMisionHulk_mp_guailla_ruby(
            combustible, revisionTecnica, averiado);
        expect(resultado).toBeTruthy();
    });
});
