const { generarFichaMaquina_mp_juan_valenzuela } =
    require('../../../src/matchers/06_objetos/fichaMaquina_mp_juan_valenzuela');

describe('Prueba generar ficha de la máquina de barbería', () => {

    test('Contiene la propiedad modelo', () => {
        const resultado = generarFichaMaquina_mp_juan_valenzuela('Wahl Senior', 90);
        expect(resultado).toHaveProperty('modelo');
    });

    test('Comprueba los componentes por valores de las propiedades', () => {
        const resultado = generarFichaMaquina_mp_juan_valenzuela('Wahl Senior', 90);
        expect(resultado).toMatchObject(
            {
                estado: 'OPERATIVA',
                componentes: {
                    motor: true
                }
            }
        );
    });
});
