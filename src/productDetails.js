const data = [
  {
    name: 'Tênis Esportivo',
    productId: 123,
  },
  {
    name: 'Camisa Gola V',
    productId: 456,
  },
  {
    name: 'Calça Jeans',
    productId: 789,
  },
  {
    name: 'Moletom Confortável',
    productId: 101,
  },
  {
    name: 'Camisa Regata ',
    productId: 112,
  },
];

const productDetails = (productName) => {
  const lowercaseTerm = productName.toLowerCase();

  const matchingProducts = data.filter((item) => item.name.toLowerCase().includes(lowercaseTerm));

  return matchingProducts.length > 0 ? matchingProducts : null;
};

module.exports = productDetails;
