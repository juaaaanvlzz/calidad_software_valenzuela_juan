function costoTotalServicios_mp_juan_valenzuela(
    cantidadServicios,
    costoPorServicio,
    impuesto) {
    const subtotal = cantidadServicios * costoPorServicio;
    const total = subtotal + (subtotal * impuesto);
    return total;
}

module.exports = { costoTotalServicios_mp_juan_valenzuela };