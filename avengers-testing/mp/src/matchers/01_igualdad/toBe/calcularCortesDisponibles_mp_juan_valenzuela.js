function calcularCortesDisponibles_mp_juan_valenzuela(bateriaDisponible, consumoPorCorte) {
    const reserva = 15;
    if (bateriaDisponible <= reserva) {
        return 0;
    }
    const bateriaUtilizable =
        bateriaDisponible - reserva;
    return Math.floor(
        bateriaUtilizable / consumoPorCorte);
}

module.exports = { calcularCortesDisponibles_mp_juan_valenzuela };