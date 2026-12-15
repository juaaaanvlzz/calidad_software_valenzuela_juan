function autorizarCorteNavaja_mp_juan_valenzuela(bateriaMaquina, filoNavaja) {
    return bateriaMaquina >= 50 && filoNavaja > 50;
}

module.exports = { autorizarCorteNavaja_mp_juan_valenzuela };
