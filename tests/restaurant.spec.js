const createMenu = require('../src/restaurant');

describe('10 - `createMenu` Tests', () => {
  it('Checks if the `createMenu()` function returns an object that has the key `fetchMenu`, which has a function as its value', () => {
    const menu = createMenu({
      food: {},
      drink: {},
    });

    expect(menu).toHaveProperty('fetchMenu');
    expect(typeof menu.fetchMenu).toBe('function');
  });

  it('Checks if "returnedObject.fetchMenu()" returns an object with only the keys `food` and `drink`', () => {
    const menu = createMenu({
      food: {},
      drink: {},
    });

    const menuKeys = Object.keys(menu.fetchMenu());

    expect(menuKeys).toHaveLength(2);
    expect(menuKeys).toEqual(expect.arrayContaining(['food', 'drink']));
  });

  it('Checks if the menu passed to the createMenu() function is identical to the menu retrieved by the "returnedObject.fetchMenu()" function', () => {
    const menuData = {
      food: { coxinha: 3.9, sandwich: 9.9 },
      drink: { water: 3.9, beer: 6.9 },
    };
    const menu = createMenu(menuData);

    expect(menu.fetchMenu()).toEqual(menuData);
  });

  it('Checks if `returnedObject.consumption`, after menu creation, returns an empty array', () => {
    const menu = createMenu({
      food: { coxinha: 3.9, sandwich: 9.9 },
      drink: { water: 3.9, beer: 6.9 },
    });

    expect(menu.consumption).toEqual([]);
  });

  it('Checks if upon calling the `order` function with an existing product, the product is added to the consumption array', () => {
    const menu = createMenu({
      food: { coxinha: 3.9, sandwich: 9.9 },
      drink: { water: 3.9, beer: 6.9 },
    });

    menu.order('coxinha');

    expect(menu.consumption).toEqual(['coxinha']);
  });

  it('Checks if upon calling the `order` function with a non-existing product, it returns "Item unavailable" and does not add anything to the array', () => {
    const menu = createMenu({
      food: { coxinha: 3.9, sandwich: 9.9 },
      drink: { water: 3.9, beer: 6.9 },
    });

    const result = menu.order('pizza');

    expect(result).toBe('Item unavailable');
    expect(menu.consumption).toEqual([]);
  });

  it('Checks if, when adding three orders in sequence, the array `objetoRetornado.consumption` contains the ordered items', () => {
    const menu = createMenu({
      food: { coxinha: 3.9, sandwich: 9.9 },
      drink: { water: 3.9, beer: 6.9 },
    });

    menu.order('coxinha');
    menu.order('beer');
    menu.order('water');

    expect(menu.consumption).toEqual(['coxinha', 'beer', 'water']);
  });

  it('Checks if the `order` function allows repeated orders to be added to `consumption`', () => {
    const menu = createMenu({
      food: { coxinha: 3.9, sandwich: 9.9 },
      drink: { water: 3.9, beer: 6.9 },
    });

    menu.order('coxinha');
    menu.order('coxinha');
    menu.order('coxinha');

    expect(menu.consumption).toEqual(['coxinha', 'coxinha', 'coxinha']);
  });

  it('Checks if, when calling `returnedObject.pay()`, the sum of the prices of everything that was ordered is returned, increased by 10%', () => {
    const menu = createMenu({
      food: { coxinha: 3.9, sandwich: 9.9 },
      drink: { water: 3.9, beer: 6.9 },
    });

    menu.order('coxinha');
    menu.order('beer');
    menu.order('water');

    const total = menu.pay();

    expect(total).toBe(16.17);
  });
});
