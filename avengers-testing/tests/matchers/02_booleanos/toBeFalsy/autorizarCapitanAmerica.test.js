const { autorizarCapitanAmerica } =
    require('../../../../src/matchers/02_booleanos/toBeFalsy/autorizarCapitanAmerica');
describe('Autorización de misión de Hulk', () => {

    test('Esperar negativa de autorizar Capitan America', () => {
        const energia = 60;
        const escudo =40;
       
        const resultado = autorizarCapitanAmerica(
            energia, escudo);
        expect(resultado).toBeFalsy();
    });
    
});