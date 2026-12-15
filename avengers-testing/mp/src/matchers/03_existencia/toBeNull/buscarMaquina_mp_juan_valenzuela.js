function buscarMaquina_mp_juan_valenzuela(
    maquinas, modelo) {
    const maquina = maquinas.find(elemento => elemento.modelo === modelo);

    return maquina || null;
}

module.exports = { buscarMaquina_mp_juan_valenzuela };
