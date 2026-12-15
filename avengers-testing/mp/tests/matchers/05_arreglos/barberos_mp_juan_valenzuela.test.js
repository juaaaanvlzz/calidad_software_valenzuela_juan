const {
    obtenerBarberosDisponibles_mp_juan_valenzuela,
    obtenerObjetosBarberosDisponibles_mp_juan_valenzuela
} = require('../../../src/matchers/05_arreglos/barberos_mp_juan_valenzuela');

describe('Prueba de obtener barberos disponibles', () => {

    test('Incluye la estación BARB-1234 entre las disponibles', () => {
        const barberos = [
            { codigo: 'BARB-1234', bateria: 90, enServicio: false },
            { codigo: 'BARB-5678', bateria: 80, enServicio: true },
            { codigo: 'BARB-9012', bateria: 70, enServicio: false },
        ];

        const resultado = obtenerBarberosDisponibles_mp_juan_valenzuela(barberos);
        expect(resultado).toContain('BARB-1234');
    });
});

describe('Prueba de obtener objetos de barberos disponibles', () => {

    test('Contiene el objeto de la estación BARB-1234', () => {
        const barberos = [
            { codigo: 'BARB-1234', bateria: 90, enServicio: false },
            { codigo: 'BARB-5678', bateria: 80, enServicio: true },
            { codigo: 'BARB-9012', bateria: 70, enServicio: false },
        ];

        const resultado = obtenerObjetosBarberosDisponibles_mp_juan_valenzuela(barberos);
        expect(resultado).toContainEqual(
            { codigo: 'BARB-1234', bateria: 90, enServicio: false }
        );
    });

    test('Determinar tamaño del arreglo', () => {
        const barberos = [
            { codigo: 'BARB-1234', bateria: 90, enServicio: false },
            { codigo: 'BARB-5678', bateria: 80, enServicio: true },
            { codigo: 'BARB-9012', bateria: 70, enServicio: false },
        ];

        const resultado = obtenerObjetosBarberosDisponibles_mp_juan_valenzuela(barberos);
        expect(resultado).toHaveLength(2);
    });
});
