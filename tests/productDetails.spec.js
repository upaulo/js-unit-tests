const productDetails = require('../src/productDetails');

describe('6 - `productDetails` Tests', () => {
  it('Checks if productDetails is a function', () => {
    expect(typeof productDetails).toBe('function');
  });

  it('Checks if the return of the function is an array', () => {
    expect(Array.isArray(productDetails('Moletom'))).toBe(true);
  });

  it('Checks if the array returned by the function contains two items', () => {
    expect((productDetails('Camisa')).length).toBe(2);
  });

  it('Checks if the items inside the array returned by the function are objects', () => {
    expect(typeof (productDetails('Calça')[0]) === 'object').toBe(true);
    expect(typeof (productDetails('Camisa')[1]) === 'object').toBe(true);
  });

  it('Checks if when passing different parameters, the two objects are also different from each other', () => {
    expect(productDetails('Tênis')[0]).not.toEqual(productDetails('Calça')[1]);
  });

  it('Checks if the search is case insensitive', () => {
    const result = productDetails('tÊnIs');
    expect(result.length).toEqual(1);
    expect(result[0].name).toEqual('Tênis Esportivo');
    expect(result[0].productId).toEqual(123);
  });

  it('Checks if the productIds are correct', () => {
    const result = productDetails('Camisa');
    expect(result[0].productId).toEqual(456);
    expect(result[1].productId).toEqual(112);
  });
});
