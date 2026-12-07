function costoTotalCombustible_mp_juan_valenzuela(
    cantidadGalones,
    costoPorGalon,
    impuesto) {
    const subtotal = cantidadGalones * costoPorGalon;
    const total = subtotal + (subtotal * impuesto);
    return total;
}

module.exports = { costoTotalCombustible_mp_juan_valenzuela };
