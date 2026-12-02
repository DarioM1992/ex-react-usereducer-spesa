import { products } from "./products.js";
import { useState } from "react";





export function ProductList() {

const [addedProducts, setAddedProducts] = useState([]);
console.log(addedProducts);





//milestone-2
// const addToCart = product => {
//   const isProductAlreadyAdded = addedProducts.some(prod => prod.name === product.name);
//   if(isProductAlreadyAdded){return;}
//   setAddedProducts(curr => [...curr,{...product, quantity: 1}]);
// }

//milestone-3
const addToCart = product => {
  const isProductAlreadyAdded = addedProducts.find(prod => prod.name === product.name);
  if(isProductAlreadyAdded){
    updateProductQuantity(isProductAlreadyAdded.name , isProductAlreadyAdded.quantity +1)
    return;
  }
  setAddedProducts(curr => [...curr,{...product, quantity: 1}]);
}

const updateProductQuantity = (name, quantity) => {
  setAddedProducts(curr => 
  curr.map (prod => prod.name === name ? {...prod, quantity} : prod));
}

// const removeFromCart = product => {
  
// }


  return (
    <>
    <div>
      <h1>Lista prodotti</h1>
      <ul>{products.map((product, index) => (
        <li key={index}>
          <p>{product.name} ({product.price.toFixed(2)} €)</p>
          <button onClick={() => addToCart(product)}> Aggiungi al carrello</button>
          <button onClick={() => removeFromCart(product)}> Rimuovi dal carrello</button>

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

