const { registrarMisiones_mp_juan_valenzuela } =
    require('../../../src/matchers/toStrictEqual/registrarMisiones_mp_juan_valenzuela');

describe('Registro de rutas', () => {

    test('Se registra una nueva ruta con los datos proporcionados', () => {
        const nombre = 'Ruta Calderón - La Marín';
        const paradas = 5;
        const descripcion = 'Ruta urbana de prueba';
        const resultado = registrarMisiones_mp_juan_valenzuela(
            nombre, paradas, descripcion);
        expect(resultado).toStrictEqual({
            nombre: 'Ruta Calderón - La Marín',
            paradas: 5,
            descripcion: 'Ruta urbana de prueba',
            activa: false,
            costoOperativo: 500
        });
    });
});
