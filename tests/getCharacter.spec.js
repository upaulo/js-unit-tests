const getCharacter = require('../src/getCharacter');

describe('9 - `getCharacter` Tests', () => {
  it('Checks if the function, when receiving no parameters, returns undefined', () => {
    expect(getCharacter()).toBeUndefined();
  });

  it('Checks if the function returns the correct object for the parameter "Arya"', () => {
    expect(getCharacter('Arya')).toEqual({
      name: 'Arya Stark',
      class: 'Rogue',
      phrases: ['Not today', 'A girl has no name.'],
    });
  });

  it('Checks if the function returns the correct object for the parameter "Brienne"', () => {
    expect(getCharacter('Brienne')).toEqual({
      name: 'Brienne Tarth',
      class: 'Knight',
      phrases: ['Im No Lady, Your Grace.', 'I, Brienne Of Tarth, Sentence You To Die.'],
    });
  });

  it('Checks if the function returns the correct object for the parameter "Melissandre"', () => {
    expect(getCharacter('Melissandre')).toEqual({
      name: 'Melissandre',
      class: 'Necromancer',
      phrases: ['Death By Fire Is The Purest Death.', 'For The Night Is Dark And Full Of Terrors.'],
    });
  });

  it('Checks if the parameter is not case sensitive', () => {
    expect(getCharacter('bRieNNe')).toEqual({
      name: 'Brienne Tarth',
      class: 'Knight',
      phrases: ['Im No Lady, Your Grace.', 'I, Brienne Of Tarth, Sentence You To Die.'],
    });
  });

  it('Checks if passing a name not in the table returns undefined', () => {
    expect(getCharacter('Paulo')).toBeUndefined();
  });
});
