function generarReporteEscudo_mp_juan_valenzuela(
    tarifaBase,
    porcentajeDescuento
) {
    const descuentoAplicado =
        tarifaBase * (porcentajeDescuento / 100);
    const tarifaFinal =
        tarifaBase - descuentoAplicado;
    return {
        tarifaBase,
        porcentajeDescuento,
        descuentoAplicado,
        tarifaFinal
    };
}

module.exports = { generarReporteEscudo_mp_juan_valenzuela };
