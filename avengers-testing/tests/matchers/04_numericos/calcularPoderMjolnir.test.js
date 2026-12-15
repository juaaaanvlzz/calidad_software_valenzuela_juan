const { calcularPoderMjolnir } =
    require('../../../../src/matchers/04_numericos/calcularPoderMjolnir');
const { calcularProduccionEnergetica } = require('../../../src/matchers/04_numericos/calcularPoderMjolnir');
describe('Prueba de mayor del Poder de Mjonir', () => {

    test('Prueba mayor que', () => {
        const resultado = calcularPoderMjolnir(
            100,4, true);
        expect(resultado).toBeGreaterThan(200);
        expect(resultado).toBeLessThanOrEqueal(200);
    });

    test('Prueba mayor que', () => {
        const resultado = calcularPoderMjolnir(
            20,4, true);
        expect(resultado).toBeLessThan(1000);
        expect(resultado).toBeLessThanOrEqueal(1000);

    });
});

describe ('Produccion energetica',() =>{

    test('Cercano',() =>{
        const resultado = calcularProduccionEnergetica(
            0.1,0.2,0.4);
        expect(resultado).toBeCloseTo(0.6,5);       
        
    });
});

describe ('Procesar Lectura Energetica',() =>{

    test('Recicbir numero ',() =>{
        const resultado = procesarLecturaEnergetica(
            "20.5");
        expect(resultado).toBe(20.5);       
        
    });

     test('Recibir NaN ',() =>{
        const resultado = procesarLecturaEnergetica(
            "ERROR_SENSOR");
        expect(resultado).toBeNan(20.5);       
        
    });
});