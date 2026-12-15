const { obtenerBateriaMaquina_mp_juan_valenzuela } =
    require('../../../../src/matchers/03_existencia/toBeUndefined/obtenerBateriaMaquina_mp_juan_valenzuela');

describe('Prueba de buscar batería de una máquina de barbería', () => {

    test('Buscar y mostrar batería undefined', () => {
        const maquinas = [
            { codigo: 'BARB-1234', modelo: 'Wahl Magic Clip', bateria: 80 },
            { codigo: 'BARB-5678', modelo: 'Andis Master', bateria: 70 },
            { codigo: 'BARB-9012', modelo: 'Babyliss GoldFX', bateria: 80 },
        ];
        const codigoBuscar = 'XYZ-0000';
        const resultado = obtenerBateriaMaquina_mp_juan_valenzuela(
            maquinas, codigoBuscar);
        expect(resultado).toBeUndefined();
    });

    test('Buscar y mostrar batería definida', () => {
        const maquinas = [
            { codigo: 'BARB-1234', modelo: 'Wahl Magic Clip', bateria: 80 },
            { codigo: 'BARB-5678', modelo: 'Andis Master', bateria: 70 },
            { codigo: 'BARB-9012', modelo: 'Babyliss GoldFX', bateria: 80 },
        ];
        const codigoBuscar = 'BARB-1234';
        const resultado = obtenerBateriaMaquina_mp_juan_valenzuela(
            maquinas, codigoBuscar);
        expect(resultado).toBeDefined();
    });

});
