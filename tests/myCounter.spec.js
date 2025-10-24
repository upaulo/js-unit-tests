const myCounter = require('../src/myCounter');

describe('8 - `myCounter` Tests', () => {
  it('Checks if the `myCounter` function works as expected', () => {
    const expectedOutput = [0, 2, 3, 1, 2, 3, 2, 2, 3, 3, 2, 3];
    expect(myCounter()).toEqual(expectedOutput);
  });
});
