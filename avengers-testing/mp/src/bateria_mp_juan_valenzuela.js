function calcularBateriaRestante_mp_juan_valenzuela(
    bateriaInicial,
    cantidadCortes,
    consumoPorCorte) {
    const bateriaConsumida = cantidadCortes * consumoPorCorte;
    const bateriaRestante = bateriaInicial - bateriaConsumida;
    return bateriaRestante;
}

module.exports = { calcularBateriaRestante_mp_juan_valenzuela };