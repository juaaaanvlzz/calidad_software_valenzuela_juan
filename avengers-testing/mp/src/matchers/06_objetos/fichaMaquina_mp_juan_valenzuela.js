function generarFichaMaquina_mp_juan_valenzuela(
    modelo, bateria) {
    return {
        modelo,
        bateria,
        componentes: {
            motor: bateria >= 30,
            cuchillas: bateria >= 20,
            indicadorLed: bateria >= 40
        },
        estado: bateria >= 50 ? 'OPERATIVA' : 'RECARGAR'
    };
}

module.exports = {
    generarFichaMaquina_mp_juan_valenzuela
};
