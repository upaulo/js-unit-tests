const average = require('../src/average');

describe('1 - `average` Tests', () => {
  it('Checks if the `average` function returns the average of its values when receiving an array of numbers', () => {
    expect(average([3, 4, 5])).toEqual(4);
    expect(average([0, 0, 0, 0, 0, 0, 0])).toEqual(0);
    expect(average([1, 2, 3])).toEqual(2);
    expect(average([0, 0, 0, 0, 0, 0, 1])).toEqual(0);
    expect(average([47, 63, 122])).toEqual(77);

    expect(average([-11, 2, 5])).toEqual(-1);
    expect(average([-11, -5, 2])).toEqual(-5);
  });

  it('Checks if the `average` function returns `undefined` when receiving an array containing non-numeric values', () => {
    expect(average([1, 2, 3, '4', 5])).toBeUndefined();
    expect(average(['um', 'dois', 'tres'])).toBeUndefined();
    expect(average([1, 2, '3'])).toBeUndefined();
    expect(average([' '])).toBeUndefined();
  });

  it('Checks if the `average` function returns `undefined` when receiving an empty array', () => {
    expect(average([])).toBeUndefined();
  });
});
