import { products } from "./products.js";

export function ProductList() {
  return (
    <div>
      <h1>Lista prodotti</h1>

      {products.map((product, index) => (
        <div key={index}>
          <h3>{product.name}</h3>
          <p>Prezzo: €{product.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}
