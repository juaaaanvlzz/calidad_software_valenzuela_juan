const { buscarMaquina_mp_juan_valenzuela } =
    require('../../../../src/matchers/03_existencia/toBeNull/buscarMaquina_mp_juan_valenzuela');

describe('Prueba de buscar máquina de barbería por modelo', () => {
    test('Buscar máquina que devuelva null', () => {
        const maquinasEvaluar = [
            { codigo: 'BARB-1234', modelo: 'Wahl Magic Clip', bateria: 80 },
            { codigo: 'BARB-5678', modelo: 'Andis Master', bateria: 70 },
            { codigo: 'BARB-9012', modelo: 'Babyliss GoldFX', bateria: 80 }
        ];
        const modeloBuscar = 'JRL 2020C';
        const resultado = buscarMaquina_mp_juan_valenzuela(maquinasEvaluar, modeloBuscar);
        expect(resultado).toBeNull();
    });
});
