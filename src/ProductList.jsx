import { products } from "./products.js";
import { useState } from "react";





export function ProductList() {

// const [addedProducts, setAddedProducts] = useState([]);
  return (
    <div>
      <h1>Lista prodotti</h1>

      <ul>{products.map((product, index) => (
        <li key={index}>
          <p>{product.name} ({product.price.toFixed(2)} €)</p>
          
        </li>
      ))}
      </ul>
    </div>
  );
}

/* {<button onClick={() =>product.push(product => pro) }</div> >Aggiungi al carrello</button>} */