import { products } from "./products.js";
import { useReducer} from "react";

//BONUS-2
function cartReducer(addedProducts, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      // Logica per aggiungere un prodotto
    const addedProduct = addedProducts.find(prod => prod.name === action.payload.name);
      if(addedProduct){
        action.payload.quantity = addedProduct.quantity + 1;
      }else{
      return [...addedProducts, {
        ...action.payload,
        quantity: 1
      }];
     }  
    case 'UPDATE_QUANTITY':
      // Logica per aggiornare la quantità
      if(action.payload.quantity < 1 || isNaN(action.payload.quantity)){
        return addedProducts;
      }  
      return addedProducts.map(prod => prod.name === action.payload.name ? 
        { ...prod, quantity: action.payload.quantity} 
        : prod);
    case 'REMOVE_ITEM':
      // Logica per rimuovere un prodotto
        return addedProducts.filter(prod => prod.name !== action.payload)
    default:
      return addedProduct;
  }
}



export function ProductList() {

const [addedProducts, dispatchCart] = useReducer(cartReducer, []);
console.log(addedProducts);


//milestone-2
// const addToCart = product => {
//   const isProductAlreadyAdded = addedProducts.some(prod => prod.name === product.name);
//   if(isProductAlreadyAdded){return;}
//   setAddedProducts(curr => [...curr,{...product, quantity: 1}]);
// }

//milestone-3
// const addToCart = product => {
//   const isProductAlreadyAdded = addedProducts.find(prod => prod.name === product.name);
//   if(isProductAlreadyAdded){
//     updateProductQuantity(isProductAlreadyAdded.name , isProductAlreadyAdded.quantity +1)
//     return;
//   }
//   setAddedProducts(curr => [...curr,{...product, quantity: 1}]);
// }

// const updateProductQuantity = (name, quantity) => {
//   if(quantity < 1 || isNaN(quantity)){return;}  //BONUS-1
//   setAddedProducts(curr => 
//   curr.map (prod => prod.name === name ? {...prod, quantity} : prod));
// }

// const removeFromCart = product => {
//   setAddedProducts(curr => curr.filter(prod => prod.name !== product.name));
// }

const totalPrice = addedProducts.reduce((acc, prod) => acc + (prod.price * prod.quantity),0);
console.log(totalPrice);


  return (
    <>
    <div>
      <h1>Lista prodotti</h1>
      <ul>{products.map((product, index) => (
        <li key={index}>
          <p>
            {product.name} ({product.price.toFixed(2)} €)
            </p>
          <button onClick={() => dispatchCart({type: 'ADD_ITEM', payload: product})}> Aggiungi al carrello</button>
         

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
          <p>
           {/* BONUS-1 */}
            <input type="number" value={product.quantity} onChange={        
              e => dispatchCart({
                type: 'UPDATE_QUANTITY', 
                payload: {name:product.name, quantity: parseInt(e.target.value)}
            })
          }/>     
             {/* BONUS-1 */}
            <span>x {product.name} ({product.price.toFixed(2)} €)</span>    
            </p>
              <button onClick={() => dispatchCart({type: 'REMOVE_ITEM', payload: product.name })}> Rimuovi dal carrello</button>
            </li>
          ))}
        </ul>
       
        </div>}
     <h3>Prezzo Totale: {totalPrice.toFixed(2)}€</h3>
    </>
  );
}

