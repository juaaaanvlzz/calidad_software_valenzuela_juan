function obtenerBarberosDisponibles_mp_juan_valenzuela(
    barberos) {
    return barberos.filter(barbero =>
        barbero.bateria && !barbero.enServicio
    ).map(barbero => barbero.codigo);
}

function obtenerObjetosBarberosDisponibles_mp_juan_valenzuela(
    barberos) {
    return barberos.filter(barbero =>
        barbero.bateria >= 50 && !barbero.enServicio
    );
}

module.exports = {
    obtenerBarberosDisponibles_mp_juan_valenzuela,
    obtenerObjetosBarberosDisponibles_mp_juan_valenzuela
};
