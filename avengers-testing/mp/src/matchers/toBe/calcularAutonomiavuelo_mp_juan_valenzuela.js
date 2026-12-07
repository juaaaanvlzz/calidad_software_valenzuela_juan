function calcularAutonomiaVuelo_mp_juan_valenzuela(combustibleDisponible, consumoPorKm) {
    const reserva = 15;
    if (combustibleDisponible <= reserva) {
        return 0;
    }
    const combustibleUtilizable =
        combustibleDisponible - reserva;
    return Math.floor(
        combustibleUtilizable / consumoPorKm);
}

module.exports = { calcularAutonomiaVuelo_mp_juan_valenzuela };
