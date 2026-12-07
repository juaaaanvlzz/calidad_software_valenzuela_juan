function autorizarMisionHulk_mp_juan_valenzuela(
    combustible, revisionTecnica, averiado) {

    return combustible >= 50 &&
        revisionTecnica >= 50
        && !averiado;
}

module.exports = { autorizarMisionHulk_mp_juan_valenzuela };
