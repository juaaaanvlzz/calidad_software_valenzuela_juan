function calcularPoderMjolnir(
    energiaBase, cantidadRayos, hayTormenta) {
    let poder = energiaBase+ cantidadRayos*25;
    if (hayTormenta){

    }
    return poder;
    }
function calcularProduccionEnergetica(
    moduloPrincipal,
    moduloSecundario,
    moduloAuxiliar
){
    return moduloPrincipal+
        moduloSecundario+
        moduloAuxiliar
}
function procesarLecturaEnergetica(lectura){
    return Number(lectura);
}

modulo.exports ={
    calcularPoderMjolnir,
    calcularProduccionEnergetica,
    procesarLecturaEnergetica
};