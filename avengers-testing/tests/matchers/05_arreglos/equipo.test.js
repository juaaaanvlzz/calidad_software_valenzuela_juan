const { obtenerHeroesDisponibles, obtenerObjetosHeroesDisponibles } =
  require('../../../src/matchers/05_arreglos/equipo');

describe('Prueba Obtener Heroes Disponibles', () => {

  test('Incluye Thor entre los heroes disponibles', () => {
        const heroes = [
            { nombre: 'Thor', energia: 90, ocupado: false},
            { nombre: 'Hulk', energia: 90, ocupado: true},
            { nombre: 'Iro man', energia: 90, ocupado: false},
        ]
        const resultado = obtenerObjetosHeroesDisponibles(heroes);
        expect(resultado).toContainEqual(
            {nombre: 'Thor', energia: 90, ocupado: false}
        );
  });

});

describe('Prueba Obtener Heroes Disponibles', () => {

  test('Incluye Thor entre los heroes disponibles', () => {
        const heroes = [
            { nombre: 'Thor', energia: 90, ocupado: false},
            { nombre: 'Hulk', energia: 90, ocupado: true},
            { nombre: 'Iro man', energia: 90, ocupado: false},
        ]
        const resultado = obtenerObjetosHeroesDisponibles(heroes);
        expect(resultado).toContainEqual(
            {nombre: 'Thor', energia: 90, ocupado: false}
        );
  });


    test('Determinar Tamaño del arreglo', () => {
        const heroes = [
            { nombre: 'Thor', energia: 90, ocupado: false},
            { nombre: 'Hulk', energia: 90, ocupado: true},
            { nombre: 'Iro man', energia: 90, ocupado: false},
        ]
        const resultado = obtenerObjetosHeroesDisponibles(heroes);
        expect(resultado).toHaveLength(2);
  });


});
