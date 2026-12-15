function generarCodigoCita_mp_juan_valenzuela(
    nivel, numeroCita) {
    const numero = String(numeroCita).padStart(4, '0');
    return `BARB-${nivel.toUpperCase()}-${numero}`;
}

function transferirProductos_mp_juan_valenzuela(
    stockOrigen,
    stockDestino,
    cantidad
) {
    if (cantidad <= 0) {
        throw new Error(
            'La cantidad debe ser mayor que cero'
        );
    }
    if (cantidad > stockOrigen) {
        throw new Error(
            'Stock insuficiente'
        );
    }
    if (stockDestino + cantidad > 100) {
        throw new Error(
            'Capacidad maxima superada'
        );
    }
    return {
        stockOrigen: stockOrigen - cantidad,
        stockDestino: stockDestino + cantidad
    };
}

module.exports = {
    generarCodigoCita_mp_juan_valenzuela,
    transferirProductos_mp_juan_valenzuela
};
