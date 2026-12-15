function calcularClientesAtendidos_mp_juan_valenzuela(
    clientesBase, turnosExtra, hayLluvia) {
    let clientes = clientesBase + turnosExtra * 25;
    if (hayLluvia) {
        // la lluvia no modifica la cantidad de clientes atendidos
    }
    return clientes;
}

function calcularIngresosBarberia_mp_juan_valenzuela(
    cajaPrincipal,
    cajaSecundaria,
    cajaAuxiliar
) {
    return cajaPrincipal +
        cajaSecundaria +
        cajaAuxiliar;
}

function procesarLecturaCaja_mp_juan_valenzuela(lectura) {
    return Number(lectura);
}

module.exports = {
    calcularClientesAtendidos_mp_juan_valenzuela,
    calcularIngresosBarberia_mp_juan_valenzuela,
    procesarLecturaCaja_mp_juan_valenzuela
};
