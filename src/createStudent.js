function createStudent(name) {
  if (!name) return undefined;

  return {
    name,
    feedback() {
      return 'Eita pessoa boa!';
    },
  };
}

module.exports = createStudent;
