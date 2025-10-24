const createStudent = require('../src/createStudent');

const goodPerson = 'Eita pessoa boa!';

describe('5 - `createStudent` Tests', () => {
  it('Checks if the `createStudent` function returns the expected object', () => {
    const student = createStudent('Paulo, the Lone Wolf');
    expect(typeof student).toBe('object');
    expect(typeof student.feedback).toBe('function');
    expect(student.name).toMatch(/Paulo, the Lone Wolf/);
    expect(student.feedback()).toBe(goodPerson);

    const student2 = createStudent('Maria');
    expect(typeof student2).toBe('object');
    expect(typeof student2.feedback).toBe('function');
    expect(student2.name).toMatch(/Maria/);
    expect(student2.feedback()).toBe(goodPerson);
  });

  it('Checks if the "createStudent" function returns undefined if no parameter is passed', () => {
    expect(createStudent()).toBeUndefined();
  });
});
