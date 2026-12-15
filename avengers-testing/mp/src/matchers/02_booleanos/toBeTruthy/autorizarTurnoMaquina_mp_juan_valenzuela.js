function autorizarTurnoMaquina_mp_juan_valenzuela(
    bateria, nivelDesinfeccion, danada) {

    return bateria >= 50 &&
        nivelDesinfeccion >= 50
        && !danada;
}

module.exports = { autorizarTurnoMaquina_mp_juan_valenzuela };