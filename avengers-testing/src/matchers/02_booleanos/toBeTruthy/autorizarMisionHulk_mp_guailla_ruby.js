function autorizarMisionHulk_mp_guailla_ruby(
    combustible, revisionTecnica, averiado) {

    return combustible >= 50 &&
        revisionTecnica >= 50
        && !averiado;
}

module.exports = { autorizarMisionHulk_mp_guailla_ruby };
