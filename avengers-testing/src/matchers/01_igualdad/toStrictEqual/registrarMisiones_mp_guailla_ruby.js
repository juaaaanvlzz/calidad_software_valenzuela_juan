function registrarMisiones_mp_guailla_ruby(
    nombre, paradas, descripcion) {
    return {
        nombre: nombre,
        paradas: paradas,
        descripcion: descripcion,
        activa: false,
        costoOperativo: paradas * 100
    };
}

module.exports = { registrarMisiones_mp_guailla_ruby };
