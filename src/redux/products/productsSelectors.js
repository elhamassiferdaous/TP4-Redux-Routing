export const selectAllProducts = (state) => state.products;

export const selectProductById = (state, id) =>
  state.products.find((product) => product.id === Number(id));

export const selectProductsByCategory = (state, category) =>
  state.products.filter((product) => product.category === category);
