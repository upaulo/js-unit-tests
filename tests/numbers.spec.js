const numbers = require('../src/numbers');

describe('2 - `numbers` Tests', () => {
  it('Checks if the `numbers` function returns `true` when it receives numeric values', () => {
    expect(numbers([1, 2, 3, 4, 5])).toBe(true);
    expect(numbers([10, 20, 30, 40, 50])).toBe(true);
  });

  it('Checks if the `numbers` function returns `false` when it receives non-numeric values', () => {
    expect(numbers([1, 2, '3', 4, 5])).toBe(false);
    expect(numbers([1, 'a', 3, 4, 5])).toBe(false);
  });

  it('Checks if the `numbers` function returns `undefined` when it receives an empty array', () => {
    expect(numbers([])).toBeUndefined();
  });
});
