function registrarServicioDomicilio_mp_juan_valenzuela(
    nombre, clientes, descripcion) {
    return {
        nombre: nombre,
        clientes: clientes,
        descripcion: descripcion,
        activa: false,
        costoOperativo: clientes * 100
    };
}

module.exports = { registrarServicioDomicilio_mp_juan_valenzuela };