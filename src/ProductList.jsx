import { products } from "./products.js";
import { useState } from "react";





export function ProductList() {

const [addedProducts, setAddedProducts] = useState([]);
console.log(addedProducts);

const addToCart = product => {
  const isProductAlreadyAdded = addedProducts.some(prod => prod.name === product.name);
  if(isProductAlreadyAdded){return;}
  setAddedProducts(curr => [...curr,{...product, quantity: 1}]);
}

  return (
    <>
    <div>
      <h1>Lista prodotti</h1>
      <ul>{products.map((product, index) => (
        <li key={index}>
          <p>{product.name} ({product.price.toFixed(2)} €)</p>
          <button onClick={() => addToCart(product)}> Aggiungi al carrello</button>
        </li>
      ))}
      </ul>
    </div>
      {addedProducts.length > 0 && 
      <div>
        <h2>Carrello:</h2>
        <ul>
          {addedProducts.map((product, index) => (
            <li key={index}>
              <p>{product.quantity} x {product.name} ({product.price.toFixed(2)}€)</p>
            </li>
          ))}
        </ul>
        </div>}
    
    </>
  );
}

