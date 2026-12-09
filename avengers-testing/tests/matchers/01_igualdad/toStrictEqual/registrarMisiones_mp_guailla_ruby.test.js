const { registrarMisiones_mp_guailla_ruby } =
    require('../../../../src/matchers/01_igualdad/toStrictEqual/registrarMisiones_mp_guailla_ruby');
describe('Registro de rutas', () => {

    test('Se registra una nueva ruta con los datos proporcionados', () => {
        const nombre = 'Ruta Calderón - La Marín';
        const paradas = 5;
        const descripcion = 'Ruta urbana de prueba';
        const resultado = registrarMisiones_mp_guailla_ruby(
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
