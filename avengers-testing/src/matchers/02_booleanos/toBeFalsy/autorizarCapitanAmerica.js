const { autorizarCapitanAmerica } =     
require("../toBeTruthy/autorizarCapitanAmerica");

function autorizarCapitanAmerica(
    energia,escudo){
        return energia>=50 &&
                 escudo>50;   
    }
module.exports = {autorizarCapirtanAmerica};