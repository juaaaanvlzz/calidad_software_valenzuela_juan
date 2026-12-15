const { registrarServicioDomicilio_mp_juan_valenzuela } =
    require('../../../../src/matchers/01_igualdad/toStrictEqual/registrarServicioDomicilio_mp_juan_valenzuela');

describe('Registro de servicios a domicilio', () => {

    test('Se registra un nuevo servicio a domicilio con los datos proporcionados', () => {
        const nombre = 'Jornada Norte - Pomasqui';
        const clientes = 5;
        const descripcion = 'Servicio a domicilio corporativo';
        const resultado = registrarServicioDomicilio_mp_juan_valenzuela(
            nombre, clientes, descripcion);
        expect(resultado).toStrictEqual({
            nombre: 'Jornada Norte - Pomasqui',
            clientes: 5,
            descripcion: 'Servicio a domicilio corporativo',
            activa: false,
            costoOperativo: 500
        });
    });
});