function obtenerBateriaMaquina_mp_juan_valenzuela(
    maquinas, codigo) {
    const maquina = maquinas.find(
        maquina => maquina.codigo === codigo);
    return maquina?.bateria;
}

module.exports = { obtenerBateriaMaquina_mp_juan_valenzuela };
