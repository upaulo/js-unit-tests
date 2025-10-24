const circle = require('../src/circle');

describe('4 - `circle` Tests', () => {
  it('Checks if circle returns undefined when the passed parameter is not a number', () => {
  });

  it('Checks if circle returns an object', () => {
    expect(typeof circle(5)).toEqual('object');
  });

  it('Checks if the returned object has 3 properties', () => {
    expect(Object.keys(circle(6)).length).toEqual(3);
  });

  it('Checks if within the returned object, there exists a `key` with a `value` equal to the correct circumference for a circle with radius 2', () => {
    expect(circle(2)).toHaveProperty('circumference', 12.56);
  });

  it('Checks if within the returned object, there exists a `key` with a `value` equal to the correct area for a circle with radius 3', () => {
    expect(circle(3)).toHaveProperty('area', 28.26);
  });

  it('Checks if the function returns, in an object, the correct data for a circle with radius 3', () => {
    expect(circle(3)).toMatchObject({
      radius: 3,
      area: 28.26,
      circumference: 18.84,
    });
  });

  it('Checks if the function, when receiving no parameter, returns undefined', () => {
    expect(circle()).toBeUndefined();
  });
});
