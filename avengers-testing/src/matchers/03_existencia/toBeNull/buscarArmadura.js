function buscarArmadura(
    armaduras, modelos) {
        const armaduta = armaduras.find(elemento=>elemento.modelo===modelo)

        return armadura || null;
    }
module.exports = {buscarArmadura}